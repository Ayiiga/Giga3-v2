import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const manifestPath = fileURLToPath(new URL("../docs/gigalearn/nacca-release-manifest.json", import.meta.url));
const requiredPhases = ["kg", "lower-primary", "upper-primary", "jhs", "shs"];
const requiredFeatures = ["diagnostics", "adaptive-exams", "phonics", "educational-games", "learning-aids", "lessons-and-teacher-tools", "revision-and-mastery", "existing-question-banks"];
const issues = [];
try {
  const manifest = JSON.parse(readFileSync(manifestPath, "utf8"));
  if (manifest.schemaVersion !== 2) issues.push("Unsupported manifest schema");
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
  // Check the full hierarchy and the actual inventory relationships, not just totals.
  const hierarchy = ["edition", "grade", "subject", "strand", "subStrand", "standard", "indicator"];
  const coreFeatures = ["diagnostics", "adaptive-exams", "phonics", "educational-games"];
  const nonempty = value => typeof value === "string" && value.trim().length > 0;
  const keyOf = row => JSON.stringify(hierarchy.map(field => row[field]));
  function readInventory(path, label) {
    if (!nonempty(path) || !/^docs\/gigalearn\/[a-zA-Z0-9_./-]+\.json$/.test(path) || path.split("/").includes("..")) {
      issues.push(label + ": inventory path missing or invalid");
      return [];
    }
    const rows = JSON.parse(readFileSync(new URL("../" + path, import.meta.url), "utf8"));
    if (!Array.isArray(rows) || !rows.length) {
      issues.push(label + ": inventory empty or invalid");
      return [];
    }
    return rows;
  }
  const curriculum = readInventory(manifest.curriculumInventoryPath, "Curriculum");
  const activities = readInventory(manifest.activityInventoryPath, "Activity");
  const indexed = new Map();
  for (const row of curriculum) {
    if (!hierarchy.every(field => nonempty(row[field])) || !requiredPhases.includes(row.phase) ||
        !nonempty(row.source) || !/^https:\/\/(www\.)?nacca\.gov\.gh\/[^#]+#page=[1-9]\d*$/.test(row.source) ||
        row.sourceVerified !== true || !nonempty(row.sourceReviewReference)) {
      issues.push("Unverified or incomplete curriculum hierarchy: " + keyOf(row));
      continue;
    }
    if (indexed.has(keyOf(row))) issues.push("Duplicate curriculum hierarchy: " + keyOf(row));
    indexed.set(keyOf(row), row);
    for (const feature of coreFeatures) {
      const applicability = row.applicability?.[feature];
      if (applicability !== "required" && !(applicability?.status === "not-applicable" && nonempty(applicability.reason) && nonempty(applicability.reviewReference))) {
        issues.push("Missing reviewed applicability: " + feature + " " + keyOf(row));
      }
    }
  }
  for (const phase of requiredPhases) if (!curriculum.some(row => row.phase === phase)) issues.push("No curriculum inventory for " + phase);
  const activityIds = new Set();
  const covered = new Set();
  for (const activity of activities) {
    if (!nonempty(activity.id) || activityIds.has(activity.id) || !requiredFeatures.includes(activity.feature) ||
        activity.independentReviewPassed !== true || !nonempty(activity.reviewReference) ||
        !nonempty(activity.assessmentMethod) || !Array.isArray(activity.mappings) || !activity.mappings.length) {
      issues.push("Invalid, duplicate or unreviewed activity: " + activity.id);
      continue;
    }
    activityIds.add(activity.id);
    for (const mapping of activity.mappings) {
      if (!hierarchy.every(field => nonempty(mapping[field])) || !indexed.has(keyOf(mapping))) {
        issues.push("Activity mapping does not match source inventory: " + activity.id);
        continue;
      }
      covered.add(JSON.stringify([activity.feature, keyOf(mapping)]));
    }
  }
  for (const row of indexed.values()) {
    for (const feature of coreFeatures) {
      if (row.applicability?.[feature] === "required" && !covered.has(JSON.stringify([feature, keyOf(row)]))) {
        issues.push("Uncovered required indicator: " + feature + " " + keyOf(row));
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
