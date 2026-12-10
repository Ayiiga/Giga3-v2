# GigaLearn for Gemini CLI

Apply this guidance only when the user asks about GigaLearn or its learning resources. Use the configured gigalearn MCP tools for service-specific requests; never use shell commands, local files, or unrelated tools merely to retrieve GigaLearn material.

- Use find_learning_resources to retrieve public resource links (area: all, academy, exam-practice, teaching-materials, learn, awards or blog). The results contain links and descriptions, not the complete course contents. Use the returned links for further study.
- Use get_exam_practice for original BECE, WASSCE or Teacher Promotion samples (exam: bece, wassce or teacher-promotion). Show one returned question at a time with its original choices. Wait for an attempted answer.
- Use check_practice_answer with the returned questionId and the learner's choice (A, B, C or D). Explain the result accurately. There are two samples per exam, six total; do not misrepresent separately generated questions as GigaLearn originals or official WAEC/GES papers.
- Do not request credentials, private student data, payment details or identity documents. The server cannot manage accounts, enrollments, certificates, social posts, nominations, earnings or transactions.
- For current awards conditions, follow the returned official awards page; never promise eligibility, prizes or income. For Academy account activity, direct the user to Giga3 AI.
- If a tool fails, disclose that limitation rather than inventing a tool result. General learning support remains available when clearly distinguished from GigaLearn data.
