"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { formatCsvReport, isCsvFile, profileCsv } from "@/lib/dataDetective/csvProfile";

const examples = {
  "Synthetic Ghana sales": "period,branch,units,revenue_ghs\nNovember,Accra,24,408\nNovember,Kumasi,19,323\nDecember,Accra,28,476\nDecember,Kumasi,,340\nDecember,Kumasi,,340",
  "Synthetic student scores": "learner,quiz_1,quiz_2\nStudent A,8,9\nStudent B,6,8\nStudent C,,7\nStudent D,7,9",
};

const numberFormat = new Intl.NumberFormat("en-GH", { maximumSignificantDigits: 6 });

export function DataDetectivePreview() {
  const pending = useRef<FileReader>();
  const fileInput = useRef<HTMLInputElement>(null);
  const [profile, setProfile] = useState<ReturnType<typeof profileCsv>>();
  const [reading, setReading] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => () => {
    const reader = pending.current;
    pending.current = undefined;
    reader?.abort();
  }, []);

  function clear(message = "") {
    const reader = pending.current;
    pending.current = undefined;
    reader?.abort();
    if (fileInput.current) fileInput.current.value = "";
    setReading(false);
    setProfile(undefined);
    setMessage(message);
  }

  function analyze(bytes: Uint8Array) {
    try {
      setProfile(profileCsv(bytes));
      setMessage("Analysis complete.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Unable to analyze the CSV.");
    }
  }

  function readFile(file: File) {
    clear();
    if (!isCsvFile(file)) {
      setMessage("Choose a UTF-8 .csv file up to 1 MB.");
      return;
    }
    const reader = new FileReader();
    pending.current = reader;
    setReading(true);
    setMessage("Reading the CSV on this device.");
    reader.onload = () => {
      if (pending.current !== reader) return;
      pending.current = undefined;
      setReading(false);
      if (reader.result instanceof ArrayBuffer) analyze(new Uint8Array(reader.result));
    };
    reader.onerror = () => {
      if (pending.current !== reader) return;
      clear("Unable to read the file.");
    };
    reader.readAsArrayBuffer(file);
  }

  function downloadReport() {
    if (!profile) return;
    const url = URL.createObjectURL(new Blob([formatCsvReport(profile)], { type: "text/plain;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "giga3data-detective-report.txt";
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1_000);
  }

  async function downloadWordReport() {
    if (!profile) return;
    const report = formatCsvReport(profile);
    setExporting(true);
    setMessage("Preparing Word report.");
    try {
      const [{ documentFromMarkdown }, { downloadDocumentExport }] = await Promise.all([
        import("@/lib/documents/model"),
        import("@/lib/documents/download"),
      ]);
      const document = documentFromMarkdown("", { title: "Giga3Data Detective report", templateKind: "report" });
      document.content.content = report.trimEnd().split("\n").map(line => ({
        type: "paragraph",
        ...(line ? { content: [{ type: "text", text: line }] } : {}),
      }));
      await downloadDocumentExport(document, "docx");
      setMessage("Word report downloaded.");
    } catch {
      setMessage("Could not export the Word report. The plain-text download is still available.");
    } finally {
      setExporting(false);
    }
  }

  return (
    <div className="space-y-6">
      <p className="text-muted">Inspect a CSV on this device. The file and report stay in this page unless you download the report.</p>
      <section aria-label="Choose a dataset" className="space-y-4 rounded-2xl border border-border p-4">
        <label className="block space-y-1 font-medium">
          <span>CSV file (UTF-8, up to 1 MB)</span>
          <input ref={fileInput} type="file" accept=".csv,text/csv" disabled={exporting} className="block w-full text-sm" onChange={event => {
            const file = event.target.files?.[0];
            if (file) readFile(file);
          }} />
        </label>
        <div className="flex flex-wrap gap-2">
          {Object.entries(examples).map(([name, csv]) => <Button key={name} variant="secondary" disabled={exporting} onClick={() => {
            clear();
            analyze(new TextEncoder().encode(csv));
          }}>{name}</Button>)}
          {(profile || reading) && <Button variant="secondary" disabled={exporting} onClick={() => clear(reading ? "Reading cancelled." : "Dataset cleared.")}>{reading ? "Cancel reading" : "Clear dataset"}</Button>}
        </div>
        <p role="status">{message}</p>
      </section>
      {profile && <section aria-label="Analysis results" className="space-y-4">
        <h2 className="text-xl font-bold">CSV profile</h2>
        <p>{profile.rowCount} data rows · {profile.duplicates} repeated rows beyond the first copy</p>
        <div className="grid gap-4 sm:grid-cols-2">
          {profile.columns.map(column => <article key={column.name} className="min-w-0 space-y-2 rounded-2xl border border-border p-4">
            <h3 className="break-words font-bold">{column.name}</h3>
            <p>{column.type} · {column.missing} missing</p>
            {column.type === "numeric" && <>
              <p className="break-words">Min {numberFormat.format(column.min)} · Max {numberFormat.format(column.max)} · Mean {numberFormat.format(column.mean)}</p>
              <figure>
                <figcaption className="text-sm">Histogram counts, lowest to highest</figcaption>
                <ul className="space-y-1 text-sm">
                  {column.bins.map((count, index) => <li key={index} className="flex items-center gap-2">
                    <span className="w-12 shrink-0">Bin {index + 1}</span>
                    <meter className="w-full" value={count} max={profile.rowCount} aria-label={`Bin ${index + 1}: ${count} rows`} />
                    <span>{count}</span>
                  </li>)}
                </ul>
              </figure>
            </>}
          </article>)}
        </div>
        <p className="text-sm text-muted">Means use nonmissing values. Duplicate rows remain in the calculations.</p>
        <div className="flex flex-wrap gap-2">
          <Button onClick={downloadReport}>Download plain-text report</Button>
          <Button variant="secondary" disabled={exporting} onClick={() => void downloadWordReport()}>Download Word report</Button>
        </div>
      </section>}
    </div>
  );
}
