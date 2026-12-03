# Giga3 AI – GigaLearn for ChatGPT

The read-only MCP server offers original multiple-choice practice for BECE, WASSCE and Teacher Promotion. Learners can check answers and find public teaching and Academy resources. The pilot contains two sample questions per exam. The service takes fixed choices and document identifiers as inputs. It does not call the Giga3 AI production backend, request an account or save student information.

## Test and deploy

Run `npm ci`, then `npm test` and `npm run deploy -- --dry-run`. For a local Worker, use `npm run dev` and point an MCP client at `http://localhost:8787/mcp`.

Deploy this as a separate Cloudflare Worker using an authorized Workers-enabled account. Run `npm run deploy` and note the HTTPS URL in the deployment result. Connect to its `/mcp` path with an MCP client and verify that initialization, listing tools and invoking the three tools succeed. No application credentials are required. Confirm that the publishing identity can complete OpenAI’s domain verification for the host, and use an owned custom domain if required by the portal.

## Prepare the directory submission

Run `npm run package:plugin -- https://YOUR-VERIFIED-HOST/mcp` from this directory after deployment. This creates `gigalearn-plugin.zip` and requires the `zip` command. Confirm the publisher identity, directory category and metadata in the submission portal. Verify that the linked privacy notice covers the actual handling of plugin traffic before submission.

In the OpenAI Developer Platform, upload the ZIP under **Plugins → Upload new or existing plugin**. Connect the MCP server, complete domain verification, run the checks, then submit for review. Choose when to publish after approval.
