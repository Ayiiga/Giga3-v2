import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const manifestPath = fileURLToPath(new URL("../docs/gigalearn/nacca-release-manifest.json", import.meta.url));
const requiredPhases = ["kg", "lower-primary", "upper-primary", "jhs", "shs"];
const requiredFeatures = ["diagnostics", "adaptive-exams", "phonics", "educational-games", "learning-aids", "lessons-and-teacher-tools", "revision-and-mastery", "existing-question-banks"];
const issues = [];
try {
  const manifest = JSON.parse(readFileSync(manifestPath, "utf8"));
  if (manifest.schemaVersion !== 1) issues.push("Unsupported manifest schema");
  if (manifest.releaseStatus !== "verified") issues.push("Release status is not verified");
  for (const [name, required, rows] of [["phase", requiredPhases, manifest.phaseAudits], ["feature", requiredFeatures, manifest.featureAudits]]) {
    for (const id of required) {
      const matches = Array.isArray(rows) ? rows.filter(row => row.id === id) : [];
      const row = matches[0];
      if (matches.length !== 1 || row.status !== "verified") {
        issues.push(name + " " + id + ": incomplete audit");
        continue;
      }
      const evidence = row.inventoryEvidence;
      if (!evidence || !Number.isSafeInteger(evidence.expected) || evidence.expected <= 0 ||
          evidence.verified !== evidence.expected || evidence.unmapped !== 0 ||
          evidence.independentReviewPassed !== true || !evidence.reportPath) {
        issues.push(name + " " + id + ": incomplete coverage evidence");
      } else {
        // An inventory report must actually exist in the repository.
        try {
          if (typeof evidence.reportPath !== "string" || !/^docs\/gigalearn\/[a-zA-Z0-9_./-]+$/.test(evidence.reportPath) || evidence.reportPath.split("/").includes("..")) throw new Error("unsafe report path");
          if (!readFileSync(new URL("../" + evidence.reportPath, import.meta.url), "utf8").trim()) throw new Error("empty report");
        } catch { issues.push(name + " " + id + ": missing or invalid evidence report"); }
      }
    }
  }
  if (!manifest.independentReview?.reviewer || !manifest.independentReview?.date || !manifest.independentReview?.report) issues.push("Independent academic review is missing");
  if (!manifest.ownerReleaseApproval?.date || !manifest.ownerReleaseApproval?.reference) issues.push("Owner release approval is missing");
} catch (error) {
  issues.push("Manifest unreadable: " + error.message);
}
if (issues.length) {
  console.error("GigaLearn NaCCA release BLOCKED");
  for (const issue of issues) console.error("- " + issue);
  process.exitCode = 1;
} else {
  console.log("GigaLearn curriculum release manifest checks passed. CI, device QA and deployment approval still apply.");
}
