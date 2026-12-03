# Giga3 AI – GigaLearn for ChatGPT

The read-only MCP server offers original multiple-choice practice for BECE, WASSCE and Teacher Promotion. Learners can check answers and find public resources in this order: Academy courses and workspace entry, Exam Practice, Learning Aids, Learn, GigaSocial Awards, and the Giga3 AI Blog. The Academy and Awards links lead to Giga3 AI for account activity and current rules. The pilot contains two sample questions per exam. The service takes fixed choices and document identifiers as inputs. It does not call the Giga3 AI production backend, request an account or save student information.

## Test and deploy

Run `npm ci`, then `npm test` and `npm run deploy -- --dry-run`. For a local Worker, use `npm run dev` and point an MCP client at `http://localhost:8787/mcp`.

The Giga3 AI Cloudflare Pages workflow installs and tests this integration before deploying the Pages Function at `https://www.giga3ai.com/mcp`. It checks the live endpoint with `npm run smoke -- https://www.giga3ai.com/mcp`. The endpoint uses public material and requires no application credentials. Use the production domain when completing OpenAI’s domain verification. The standalone Worker configuration can also be used for isolated development.

## Prepare the directory submission

Run `npm run package:plugin -- https://www.giga3ai.com/mcp` from this directory after deployment. This creates `gigalearn-plugin.zip` and requires the `zip` command. Confirm the publisher identity, directory category and metadata in the submission portal. Verify that the linked privacy notice covers the actual handling of plugin traffic before submission.

In the OpenAI Developer Platform, upload the ZIP under **Plugins → Upload new or existing plugin**. Connect the MCP server, complete domain verification, run the checks, then submit for review. Choose when to publish after approval.
