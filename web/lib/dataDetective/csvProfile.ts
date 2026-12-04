export const maxCsvBytes = 1024 * 1024;
const maxRecords = 10_001;
const maxColumns = 40;
const maxCellLength = 2_000;

export function isCsvFile(file: Pick<File, "name" | "size" | "type">) {
  return /\.csv$/i.test(file.name) && file.size > 0 && file.size <= maxCsvBytes &&
    ["", "text/csv", "application/csv", "text/plain", "application/vnd.ms-excel"].includes(file.type);
}

function parseRecords(text: string) {
  const records: string[][] = [];
  let record: string[] = [];
  let cell = "";
  let quote: "open" | "closed" | null = null;
  let quotedRecord = false;

  function finishCell() {
    if (record.length >= maxColumns) throw new Error("Use at most 40 columns.");
    record.push(cell);
    cell = "";
    quote = null;
  }

  function finishRecord() {
    finishCell();
    if (quotedRecord || record.length > 1 || record[0].trim()) {
      if (records.length >= maxRecords) throw new Error("Use at most 10,000 data rows.");
      records.push(record);
    }
    record = [];
    quotedRecord = false;
  }

  for (let index = 0; index < text.length; index++) {
    const character = text[index];
    if (quote === "open") {
      if (character === '"' && text[index + 1] === '"') {
        cell += '"';
        index++;
      } else if (character === '"') {
        quote = "closed";
      } else {
        cell += character;
      }
    } else if (character === ",") {
      finishCell();
    } else if (character === "\r" || character === "\n") {
      if (character === "\r" && text[index + 1] === "\n") index++;
      finishRecord();
    } else if (quote === "closed") {
      throw new Error("Unexpected text after a quoted field.");
    } else if (character === '"') {
      if (cell) throw new Error("Wrap fields containing quotes in double quotes.");
      quotedRecord = true;
      quote = "open";
    } else {
      cell += character;
    }
    if (cell.length > maxCellLength) throw new Error("A CSV field is too long.");
  }

  if (quote === "open") throw new Error("Close the quoted field before the end of the CSV.");
  if (cell || record.length || quote === "closed") finishRecord();
  return records;
}

const decimal = /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i;

function parseDecimal(value: string) {
  if (!decimal.test(value)) return Number.NaN;
  const number = Number(value);
  const significand = value.split(/[eE]/, 1)[0];
  // A nonzero decimal that underflows is outside the profiler's numeric range.
  return number === 0 && /[1-9]/.test(significand) ? Number.NaN : number;
}

function numericMean(numbers: number[]) {
  let sum = 0;
  let correction = 0;
  for (const number of numbers) {
    const next = sum + number;
    // Preserve small contributions when large values subsequently cancel.
    correction += Math.abs(sum) >= Math.abs(number)
      ? (sum - next) + number
      : (number - next) + sum;
    sum = next;
  }
  return (sum + correction) / numbers.length;
}

export function profileCsv(bytes: Uint8Array) {
  if (!bytes.length || bytes.length > maxCsvBytes) throw new Error("Choose a CSV up to 1 MB.");
  let text: string;
  try {
    text = new TextDecoder("utf-8", { fatal: true }).decode(bytes);
  } catch {
    throw new Error("Save your CSV as UTF-8 and try again.");
  }
  if (/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/.test(text)) throw new Error("The CSV contains unsupported control characters.");
  const [rawHeaders, ...rows] = parseRecords(text);
  if (!rawHeaders || !rows.length) throw new Error("Provide a header and at least one data row.");

  const headers = rawHeaders.map(header => header.trim());
  if (headers.some(header => !header || /[\r\n\t]/.test(header)) ||
    new Set(headers.map(header => header.toLowerCase())).size !== headers.length) {
    throw new Error("Use distinct, nonempty column names on a single line.");
  }
  if (rows.some(row => row.length !== headers.length)) {
    throw new Error("Every row should have the same number of fields as the header.");
  }

  const columns = headers.map((name, index) => {
    const values = rows.map(row => row[index].trim()).filter(Boolean);
    const missing = rows.length - values.length;
    const numbers = values.map(parseDecimal);
    if (!numbers.length || numbers.some(number => !Number.isFinite(number) || Math.abs(number) > 1e100)) {
      return { name, missing, type: values.length ? "text or mixed" : "empty" } as const;
    }
    const min = Math.min(...numbers);
    const max = Math.max(...numbers);
    const mean = numericMean(numbers);
    const bins = Array<number>(min === max ? 1 : 5).fill(0);
    for (const number of numbers) {
      const bin = min === max ? 0 : Math.min(4, Math.floor(((number - min) / (max - min)) * 5));
      bins[bin]++;
    }
    return { name, missing, type: "numeric", min, max, mean, bins } as const;
  });

  const uniqueRows = new Set(rows.map(row => JSON.stringify(row))).size;
  return { rowCount: rows.length, duplicates: rows.length - uniqueRows, columns };
}

export function formatCsvReport(profile: ReturnType<typeof profileCsv>) {
  const lines = profile.columns.map(column => {
    const base = `${column.name}: ${column.type}; ${column.missing} missing`;
    return column.type === "numeric"
      ? `${base}; min ${column.min}; max ${column.max}; mean ${column.mean}; bin counts ${column.bins.join(", ")}`
      : base;
  });
  return [
    "Giga3Data Detective",
    `Rows: ${profile.rowCount}`,
    `Duplicate rows beyond the first identical row: ${profile.duplicates}`,
    "",
    ...lines,
    "",
    "Method",
    "Blank or whitespace-only cells count as missing. Blank physical lines are skipped.",
    "Duplicate matching compares every parsed cell exactly. Duplicate rows remain in statistics.",
    "A numeric column requires every nonblank value to be a finite decimal with absolute value at most 1e100. A nonzero value that rounds to zero makes the column text or mixed.",
    "Means use a compensated sum divided by the number of nonmissing values. Histograms group numbers into five equal-width intervals from minimum to maximum. Constant values use one interval.",
    "These statistics describe the supplied rows only. No missing values are imputed, and the analysis makes no causal or predictive claims.",
    "",
  ].join("\n");
}
