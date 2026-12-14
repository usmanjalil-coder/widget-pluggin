import { apiDocsBaseUrl } from "@/content/apiDocs";

const endpoint = `${apiDocsBaseUrl}/api/v1/public/chat`;

const curlCode = `curl -N -X POST "${endpoint}" \\
  -H "Authorization: Bearer $TELLVIRA_API_KEY" \\
  -H "Content-Type: application/json" \\
  -H "Accept: text/event-stream" \\
  -d '{"bot_id": "01J...", "message": "Hello"}'`;

const javascriptCode = `const res = await fetch("${endpoint}", {
  method: "POST",
  headers: {
    Authorization: \`Bearer \${process.env.TELLVIRA_API_KEY}\`,
    "Content-Type": "application/json",
    Accept: "text/event-stream",
  },
  body: JSON.stringify({ bot_id: "01J...", message: "Hello" }),
});`;

const pythonCode = `import os, requests

res = requests.post(
    "${endpoint}",
    headers={"Authorization": f"Bearer {os.environ['TELLVIRA_API_KEY']}",
             "Content-Type": "application/json", "Accept": "text/event-stream"},
    json={"bot_id": "01J...", "message": "Hello"},
    stream=True,
)`;

export const apiSection = {
  eyebrow: "FOR DEVELOPERS",
  title: "Building a custom flow? Use the Chat API.",
  description:
    "Stream answers from your Tellvira knowledge base into your own app or backend via REST and SSE. Available on Starter and Pro.",
  checklist: [
    "SSE streaming for real-time responses",
    "Same bot, same knowledge, your own API keys",
    "Works with curl, JavaScript and Python",
  ],
  links: [
    { label: "Read API docs", href: "/docs" },
    { label: "Get an API key", href: "/dashboard/account#api-keys" },
  ],
  examples: [
    { id: "curl", label: "curl", code: curlCode },
    { id: "javascript", label: "JavaScript", code: javascriptCode },
    { id: "python", label: "Python", code: pythonCode },
  ],
  examplesLink: {
    label: "Full streaming example in docs",
    href: "/docs/api#examples",
  },
};
