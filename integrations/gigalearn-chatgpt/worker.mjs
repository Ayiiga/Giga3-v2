import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { WebStandardStreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/webStandardStreamableHttp.js";
import { z } from "zod";
import { exams, learning } from "./catalog.mjs";

const examKeys = Object.keys(exams);
const learningKeys = Object.keys(learning);
const questions = Object.values(exams).flatMap((exam) => exam.questions);
const letters = ["A", "B", "C", "D"];
const readOnly = { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false };
const notice = "Original practice material. This is not an official WAEC or Ghana Education Service exam paper.";

function result(data) {
  return { content: [{ type: "text", text: JSON.stringify(data) }], structuredContent: data };
}

function createServer() {
  const server = new McpServer(
    { name: "giga3-gigalearn", version: "0.2.0" },
    { instructions: "Offer GigaLearn original practice one question at a time. Wait for an attempted answer before calling check_practice_answer. Prioritize Academy, Exam Practice, Learning Aids and Learn, then GigaSocial Awards and the Giga3 AI Blog. Use returned links for public resources. Direct users to Giga3 AI for Academy account activity and the official source for current award rules. Avoid requesting personal information." },
  );

  server.registerTool("get_exam_practice", {
    title: "Get GigaLearn exam practice",
    description: "Get original multiple-choice practice questions and the corresponding GigaLearn practice page. Select BECE, WASSCE or Teacher Promotion.",
    inputSchema: { exam: z.enum(examKeys) },
    annotations: readOnly,
  }, ({ exam }) => {
    const bank = exams[exam];
    const publicQuestions = bank.questions.map(({ id, subject, prompt, options }) => ({
      id, subject, prompt,
      choices: options.map((text, index) => ({ choice: letters[index], text })),
    }));
    return result({ exam: bank.title, url: bank.url, notice, questions: publicQuestions });
  });

  server.registerTool("check_practice_answer", {
    title: "Check a practice answer",
    description: "Check a learner’s selected letter for a question previously returned by get_exam_practice, with a short explanation.",
    inputSchema: { questionId: z.enum(questions.map(({ id }) => id)), choice: z.enum(letters) },
    annotations: readOnly,
  }, ({ questionId, choice }) => {
    const question = questions.find(({ id }) => id === questionId);
    const correctChoice = letters[question.answer];
    return result({ questionId, correct: choice === correctChoice, correctChoice, explanation: question.explanation });
  });

  server.registerTool("find_learning_resources", {
    title: "Find Giga3 AI learning and creator resources",
    description: "Find public links for GigaLearn Academy courses and workspace entry, Exam Practice, Learning Aids, Learn, GigaSocial Awards, and the Giga3 AI Blog.",
    inputSchema: { area: z.enum(["all", ...learningKeys]).default("all") },
    annotations: readOnly,
  }, ({ area }) => result({ resources: area === "all" ? Object.values(learning) : [learning[area]] }));

  return server;
}

export async function handleMcpRequest(request) {
  // Restrict the anonymous endpoint to small tool and protocol messages.
  const maxBytes = 16_384;
  if (Number(request.headers.get("Content-Length")) > maxBytes) {
    return new Response("Request too large", { status: 413 });
  }
  const reader = request.body?.getReader();
  const chunks = [];
  let size = 0;
  if (reader) {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > maxBytes) {
        void reader.cancel().catch(() => undefined);
        return new Response("Request too large", { status: 413 });
      }
      chunks.push(value);
    }
  }

  const server = createServer();
  const transport = new WebStandardStreamableHTTPServerTransport({
    sessionIdGenerator: undefined,
    enableJsonResponse: true,
  });
  await server.connect(transport);
  const boundedRequest = new Request(request.url, {
    method: request.method,
    headers: request.headers,
    body: new Blob(chunks),
  });
  const response = await transport.handleRequest(boundedRequest);
  const headers = new Headers(response.headers);
  headers.set("Cache-Control", "no-store");
  headers.set("X-Robots-Tag", "noindex");
  await server.close();
  return new Response(response.body, { status: response.status, headers });
}

export default {
  fetch(request) {
    if (new URL(request.url).pathname !== "/mcp") return new Response(null, { status: 404 });
    if (request.method !== "POST") return new Response(null, { status: 405, headers: { Allow: "POST" } });
    return handleMcpRequest(request);
  },
};
