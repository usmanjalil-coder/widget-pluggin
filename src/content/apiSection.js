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

const pythonCode = `import os
import requests

response = requests.post(
    "${endpoint}",
    headers={
        "Authorization": f"Bearer {os.environ['TELLVIRA_API_KEY']}",
        "Content-Type": "application/json",
        "Accept": "text/event-stream",
    },
    json={"bot_id": "01J...", "message": "Hello"},
    stream=True,
)`;

export const apiSection = {
  title: "Building your own? Use the API.",
  description:
    "Send visitor messages from your own app and get answers from your bot. Available on Starter and Pro.",
  items: [
    {
      icon: "chat",
      title: "Chat API",
      text: "Send a message and stream the bot's answer in real time.",
    },
    {
      icon: "key",
      title: "API keys per account",
      text: "Create and revoke keys in your dashboard.",
    },
    {
      icon: "book",
      title: "Same bot, same knowledge",
      text: "Your content and rules apply everywhere.",
    },
    {
      icon: "stack",
      title: "Works with any stack",
      text: "Plain HTTP and JSON, so it fits any language or framework.",
    },
  ],
  links: [
    { label: "API reference", href: "/docs" },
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
