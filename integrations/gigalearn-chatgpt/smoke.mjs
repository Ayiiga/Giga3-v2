import assert from "node:assert/strict";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StreamableHTTPClientTransport } from "@modelcontextprotocol/sdk/client/streamableHttp.js";

const endpoint = new URL(process.argv[2]);

async function smoke() {
  const client = new Client({ name: "gigalearn-production-check", version: "1.0.0" });
  const transport = new StreamableHTTPClientTransport(endpoint, {
    fetch: (input, init) => fetch(input, { ...init, signal: AbortSignal.timeout(15_000) }),
  });
  try {
    await client.connect(transport);
    const { tools } = await client.listTools();
    assert.deepEqual(tools.map(({ name }) => name).sort(), [
      "check_practice_answer", "find_learning_resources", "get_exam_practice",
    ]);
    assert.ok(tools.every(({ annotations }) => annotations?.readOnlyHint));
    const practice = await client.callTool({ name: "get_exam_practice", arguments: { exam: "bece" } });
    assert.equal(practice.structuredContent?.exam, "BECE");
    assert.ok(practice.structuredContent?.questions?.length);
    const learn = await client.callTool({ name: "find_learning_resources", arguments: {} });
    assert.deepEqual(learn.structuredContent?.resources?.map(({ url }) => url), [
      "https://www.giga3ai.com/gigalearn/academy/courses/",
      "https://www.giga3ai.com/gigalearn/exam/",
      "https://www.giga3ai.com/gigalearn/resources/",
      "https://www.giga3ai.com/gigalearn/",
      "https://www.giga3ai.com/gigasocial/awards/",
      "https://www.giga3ai.com/blog/",
    ]);
  } finally {
    await client.close();
  }
}

for (let attempt = 1; ; attempt++) {
  try {
    await smoke();
    console.log(`GigaLearn MCP passed initialization, tool discovery and Exam Practice and prioritized resource calls at ${endpoint.href}`);
    break;
  } catch (error) {
    if (attempt >= 5) throw error;
    await new Promise((resolve) => setTimeout(resolve, 6000));
  }
}
