import gigalearn from "../../integrations/gigalearn-chatgpt/worker.mjs";

export const onRequest = ({ request }) => gigalearn.fetch(request);
