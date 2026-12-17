// Candidate extraction only. Never marks source or academic review complete.
import { readFileSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

export function extractCandidates(text, source) {
  const pages = text.split("\f");
  if (pages.at(-1)?.trim() === "") pages.pop();
  const rows = [];
  // Match basic curriculum codes even where PDF layout separates the class and first dot.
  const basic = /\b((?:KG|K|B)\s*\d{1,2})\s*\.?\s*(\d+)\s*\.\s*(\d+)\s*\.\s*(\d+)\s*\.\s*(\d+)(?!\s*\.\s*\d)(?!\d)/gi;
  const secondary = /\b(\d+)\s*\.\s*(\d+)\s*\.\s*(\d+)\s*\.\s*(CS|LI)\s*\.\s*(\d+)(?!\d)/gi;
  for (const [index,page] of pages.entries()) {
    const pageNumber = index+1;
    const candidates = new Set();
    const codes = source.phase === "shs" ? secondary : basic;
    for (const m of page.matchAll(codes)) {
      let code;
      if (source.phase === "shs") code = [m[1],m[2],m[3],m[4].toUpperCase(),m[5]].join(".");
      else code = [m[1].replace(/\s/g,"").toUpperCase(),m[2],m[3],m[4],m[5]].join(".");
      if (candidates.has(code)) continue;
      candidates.add(code);
      rows.push({
        phase:source.phase, subject:source.subject, edition:source.edition,
        code, grade:source.phase==="shs"?"SHS"+m[1]:m[1].replace(/\s/g,"").toUpperCase().replace(/^K(?=\d)/,"KG"),
        page:pageNumber, source:source.url+"#page="+pageNumber,
        contentStandardCandidate:source.phase==="shs"?null:code.split(".").slice(0,-1).join("."),
        sourceVerified:false, reviewStatus:"pending",
      });
    }
  }
  return {pageCount:pages.length, candidates:rows};
}

export function main(args) {
  const [input,output] = args;
  if (!input || !output) throw new Error("Usage: node scripts/extract-nacca-candidates.mjs sources.json candidates.json");
  const sources = JSON.parse(readFileSync(input,"utf8"));
  if (!Array.isArray(sources)||!sources.length) throw new Error("Provide a nonempty source list");
  const reports = [];
  for (const source of sources) {
    if (!["kg","lower-primary","upper-primary","jhs","shs"].includes(source.phase) ||
        typeof source.subject!=="string"||!source.subject.trim()||
        typeof source.edition!=="string"||!source.edition.trim()||
        typeof source.path!=="string"||!/^https:\/\/(?:www\.)?nacca\.gov\.gh\/[^?#]+\.pdf$/i.test(source.url)) throw new Error("Invalid source descriptor");
    const pdf = readFileSync(source.path);
    if (pdf.subarray(0,5).toString()!=="%PDF-") throw new Error("Not a PDF: "+source.path);
    const text = execFileSync("pdftotext",["-layout",resolve(source.path),"-"],{encoding:"utf8",maxBuffer:64*1024*1024});
    const result = extractCandidates(text,source);
    reports.push({phase:source.phase,subject:source.subject,edition:source.edition,url:source.url,sha256:createHash("sha256").update(pdf).digest("hex"),...result,
      extractionStatus:result.candidates.length?"needs-page-review":"no-codes-found-needs-manual-review"});
  }
  writeFileSync(output,JSON.stringify({schemaVersion:1,status:"unreviewed-candidates",reports},null,2)+"\n");
  console.log("Candidate extraction complete. Review source pages, remove cross-reference/intro matches, and resolve all SHS content-standard associations manually.");
}
if(process.argv[1] && import.meta.url===pathToFileURL(resolve(process.argv[1])).href) main(process.argv.slice(2));
