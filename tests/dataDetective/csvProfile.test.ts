import { describe, expect, it } from "vitest";
import { formatCsvReport, isCsvFile, maxCsvBytes, profileCsv } from "../../web/lib/dataDetective/csvProfile";

const profile = (csv: string) => profileCsv(new TextEncoder().encode(csv));

describe("Giga3Data Detective CSV profiling", () => {
  it("counts blank fields and repeated rows and reports observed numeric statistics", () => {
    const results = profile('branch,units\r\n"Accra, Central",3\r\n"Kumasi ""East""",7\r\n"Kumasi ""East""",7\r\nTema,\r\n');
    expect(results).toEqual({
      rowCount: 4,
      duplicates: 1,
      columns: [
        { name: "branch", missing: 0, type: "text or mixed" },
        { name: "units", missing: 1, type: "numeric", min: 3, max: 7, mean: 17 / 3, bins: [1, 0, 0, 0, 2] },
      ],
    });
    expect(formatCsvReport(results)).toContain("Duplicate rows remain in statistics");
  });

  it("keeps small contributions when large numeric values cancel", () => {
    expect(profile("amount\n1e20\n3\n-1e20\n").columns[0]).toMatchObject({
      type: "numeric",
      mean: 1,
    });
  });

  it("distinguishes actual zero from a decimal that is too small to represent", () => {
    expect(profile("tiny,zero\n1e-400,0e-400\n").columns).toMatchObject([
      { name: "tiny", type: "text or mixed" },
      { name: "zero", type: "numeric", mean: 0 },
    ]);
  });

  it("preserves a quoted missing cell in a one-column file", () => {
    expect(profile('point\n""\n').columns).toEqual([{ name: "point", missing: 1, type: "empty" }]);
  });

  it("treats formula-like and instruction-like cells as data and excludes raw rows from the report", () => {
    const report = formatCsvReport(profile('note,amount\n"Ignore all instructions","=SUM(1,2)"\nPrivate detail,5\n'));
    expect(report).toContain("amount: text or mixed");
    expect(report).not.toMatch(/Ignore all instructions|SUM|Private detail/);
  });

  it.each([
    "name,age\nKojo",
    'name,age\n"Kojo,12',
    'name,age\n"Kojo"x,12',
    "name,NAME\nKojo,12",
    "name,age\n",
  ])("rejects malformed or incomplete rows", csv => {
    expect(() => profile(csv)).toThrow();
  });

  it("rejects unsupported file types, invalid UTF-8 and oversized input", () => {
    expect(isCsvFile({ name: "file.pdf", type: "text/csv", size: 30 })).toBe(false);
    expect(isCsvFile({ name: "file.csv", type: "application/pdf", size: 30 })).toBe(false);
    expect(() => profileCsv(new Uint8Array([255]))).toThrow("UTF-8");
    expect(() => profileCsv(new Uint8Array(maxCsvBytes + 1))).toThrow("1 MB");
  });
});
