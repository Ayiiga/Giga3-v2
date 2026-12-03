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
    { name: "giga3-gigalearn", version: "0.1.0" },
    { instructions: "Offer GigaLearn original practice one question at a time. Wait for an attempted answer before calling check_practice_answer. Use the returned GigaLearn links as sources. Avoid requesting personal information." },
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
    title: "Find GigaLearn resources",
    description: "Find public GigaLearn links and a practical study tip for the Learn hub, teaching and practical materials, or the Academy course catalogue.",
    inputSchema: { area: z.enum(["all", ...learningKeys]).default("all") },
    annotations: readOnly,
  }, ({ area }) => result({ resources: area === "all" ? Object.values(learning) : [learning[area]] }));

  return server;
}

export default {
  async fetch(request) {
    if (new URL(request.url).pathname !== "/mcp") {
      return new Response("Not found", { status: 404 });
    }
    const server = createServer();
    const transport = new WebStandardStreamableHTTPServerTransport({
      sessionIdGenerator: undefined,
      enableJsonResponse: true,
    });
    await server.connect(transport);
    return transport.handleRequest(request);
  },
};
