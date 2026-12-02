// A frontend referencing new cash-voting queries must not precede its backend.
const base = process.env.NEXT_PUBLIC_CONVEX_URL?.replace(/\/$/, "");
if (!base) throw new Error("Missing NEXT_PUBLIC_CONVEX_URL");
const deadline = Date.now() + 10 * 60 * 1000;
let ready = false;
while (Date.now() < deadline) {
  try {
    const response = await fetch(`${base}/api/query`, {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ path: "gigaSocialAwardsCommerce:capabilities", args: {}, format: "json" }),
      signal: AbortSignal.timeout(10000),
    });
    const data = await response.json();
    if (response.ok && data.status === "success" && data.value?.rulesVersion === 2 && data.value?.privateVoteTotals === true && data.value?.paidVotePesewas === 100) { ready = true; break; }
  } catch { /* Backend may still be deploying. */ }
  await new Promise(resolve => setTimeout(resolve, 5000));
}
if (!ready) throw new Error("Awards backend is not ready; retaining the existing frontend deployment.");
console.log("Awards backend ready: initial free vote, GH₵1 additional votes, private totals.");
