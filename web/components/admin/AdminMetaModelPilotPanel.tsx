"use client";

import { Button } from "@/components/ui/Button";
import { getSessionToken } from "@/lib/auth";
import { api } from "convex/_generated/api";
import type { MetaPilotCaseId, MetaPilotResult, MetaPilotStatus } from "convex/metaModelPilot";
import { useAction, useQuery } from "convex/react";
import { useState } from "react";

export function AdminMetaModelPilotPanel() {
  const sessionToken = getSessionToken();
  const status: MetaPilotStatus | null | undefined = useQuery(api.metaModelPilot.getStatus, sessionToken ? { sessionToken } : "skip");
  const runBenchmark = useAction(api.metaModelPilot.runBenchmark);
  const [selected, setSelected] = useState<MetaPilotCaseId>("reasoning");
  const [running, setRunning] = useState(false);
  const [result, setResult] = useState<MetaPilotResult | null>(null);
  const [error, setError] = useState("");

  if (!sessionToken || !status) return null;
  const benchmark = status.cases.find((item) => item.id === selected);

  async function run() {
    if (!sessionToken || running) return;
    setError("");
    setResult(null);
    setRunning(true);
    try {
      setResult(await runBenchmark({ sessionToken, caseId: selected }));
    } catch (error) {
      const message = (error as { data?: unknown })?.data;
      setError(typeof message === "string" ? message : "The benchmark could not run. Check account access or try again later.");
    } finally {
      setRunning(false);
    }
  }

  return (
    <section className="space-y-3 rounded-2xl border p-4 sm:p-6" aria-labelledby="meta-model-pilot-title">
      <h2 id="meta-model-pilot-title" className="text-lg font-semibold">Muse Spark pilot</h2>
      <p className="text-sm text-muted">Run a fixed benchmark in Meta Model API Standard mode. Each run can incur API charges.</p>
      {!status.enabled && (
        <p className="text-sm text-muted">The pilot is disabled. Configure the server API key and enable the pilot in Convex.</p>
      )}
      {!status.eligible && (
        <p className="text-sm text-muted">Confirm your birth month and year on your owner account to run benchmarks.</p>
      )}
      <div className="flex flex-wrap items-end gap-3">
        <label className="block text-sm">
          Benchmark
          <select
            className="mt-1 block max-w-full rounded-lg border bg-background p-2"
            value={selected}
            disabled={running}
            onChange={(event) => {
              const next = status.cases.find((item) => item.id === event.target.value);
              if (!next) return;
              setSelected(next.id);
              setResult(null);
              setError("");
            }}
          >
            {status.cases.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}
          </select>
        </label>
        <Button type="button" disabled={running || !status.enabled || !status.eligible} onClick={() => void run()}>
          {running ? "Running benchmark…" : "Run benchmark"}
        </Button>
      </div>
      {benchmark && (
        <div className="space-y-1 text-sm">
          <p><strong>Prompt.</strong> {benchmark.prompt}</p>
          <p className="text-muted"><strong>Expected result.</strong> {benchmark.expected}</p>
        </div>
      )}
      {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
      {result && (
        <div role="status" className="space-y-2 rounded-lg border p-3">
          <p className="text-sm text-muted">
            {result.model} · {(result.elapsedMs / 1000).toFixed(1)} s
            {result.inputTokens !== null && ` · ${result.inputTokens} input tokens`}
            {result.outputTokens !== null && ` · ${result.outputTokens} output tokens`}
            {result.truncated && " · Token limit reached"}
          </p>
          <p className="whitespace-pre-wrap break-words text-sm">{result.answer}</p>
        </div>
      )}
    </section>
  );
}
