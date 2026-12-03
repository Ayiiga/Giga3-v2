import assert from "node:assert/strict";
import test from "node:test";
import worker from "./worker.mjs";

async function rpc(method, params) {
  const response = await worker.fetch(new Request("https://worker.example/mcp", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json, text/event-stream" },
    body: JSON.stringify({ jsonrpc: "2.0", id: 1, method, params }),
  }));
  assert.equal(response.status, 200);
  return response.json();
}

test("initializes the public MCP endpoint and publishes only three read-only tools", async () => {
  const { result } = await rpc("initialize", {
    protocolVersion: "2025-06-18",
    capabilities: {},
    clientInfo: { name: "integration-test", version: "1.0.0" },
  });
  assert.equal(result.serverInfo.name, "giga3-gigalearn");
  const list = await rpc("tools/list");
  assert.deepEqual(list.result.tools.map(({ name }) => name), [
    "get_exam_practice", "check_practice_answer", "find_learning_resources",
  ]);
  assert.ok(list.result.tools.every(({ annotations }) => annotations.readOnlyHint));
  const unrelated = await worker.fetch(new Request("https://worker.example/"));
  assert.equal(unrelated.status, 404);
});

test("returns questions for each exam without revealing answers until checked", async () => {
  for (const exam of ["bece", "wassce", "teacher-promotion"]) {
    const { result } = await rpc("tools/call", { name: "get_exam_practice", arguments: { exam } });
    const { url, questions } = result.structuredContent;
    assert.match(url, /^https:\/\/www\.giga3ai\.com\/gigalearn\/exam\//);
    assert.equal(questions.length, 2);
    assert.ok(questions.every((question) => question.choices.length === 4 && !("answer" in question) && !("explanation" in question)));
  }
  for (const [choice, correct] of [["B", true], ["A", false]]) {
    const { result } = await rpc("tools/call", {
      name: "check_practice_answer", arguments: { questionId: "bece-english-1", choice },
    });
    assert.equal(result.structuredContent.correct, correct);
    assert.equal(result.structuredContent.correctChoice, "B");
    assert.ok(result.structuredContent.explanation);
  }
});

test("returns Learn resources and rejects unrecognized input", async () => {
  const all = await rpc("tools/call", { name: "find_learning_resources", arguments: {} });
  assert.deepEqual(all.result.structuredContent.resources.map(({ url }) => new URL(url).pathname), [
    "/gigalearn/academy/courses/",
    "/gigalearn/exam/",
    "/gigalearn/resources/",
    "/gigalearn/",
    "/gigasocial/awards/",
    "/blog/",
  ]);
  for (const [area, path] of [["exam-practice", "/gigalearn/exam/"], ["awards", "/gigasocial/awards/"], ["blog", "/blog/"]]) {
    const { result } = await rpc("tools/call", { name: "find_learning_resources", arguments: { area } });
    assert.deepEqual(result.structuredContent.resources.map(({ url }) => new URL(url).pathname), [path]);
  }
  const academy = await rpc("tools/call", { name: "find_learning_resources", arguments: { area: "academy" } });
  assert.match(academy.result.structuredContent.resources[0].url, /\/academy\/courses\/$/);
  assert.equal(academy.result.structuredContent.resources[0].workspaceUrl, "https://www.giga3ai.com/gigalearn/academy/");
  const invalid = await rpc("tools/call", { name: "find_learning_resources", arguments: { area: "unknown" } });
  assert.equal(invalid.result.isError, true);
});

test("rejects unbounded request bodies and only accepts POST on the public route", async () => {
  const url = "https://worker.example/mcp";
  const get = await worker.fetch(new Request(url));
  assert.equal(get.status, 405);
  assert.equal(get.headers.get("Allow"), "POST");
  const oversized = await worker.fetch(new Request(url, { method: "POST", body: "x".repeat(16_385) }));
  assert.equal(oversized.status, 413);
});
