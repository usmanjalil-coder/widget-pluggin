import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Breadcrumbs } from "@/components/marketing/Breadcrumbs";
import { PostToc } from "@/components/marketing/PostToc";
import { ApiCodeBlock } from "@/components/marketing/ApiCodeBlock";
import { Badge } from "@/components/ui";
import { ApiExampleTabs } from "@/components/marketing/ApiExampleTabs";
import { apiDocs, apiDocsBaseUrl } from "@/content/apiDocs";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "API Reference",
  description:
    "Server-to-server Chat API reference for Tellvira: authentication, POST /api/v1/public/chat parameters, SSE events, errors, rate limits, and examples.",
  path: "/docs/api",
});

const wideColumns = new Set([
  "Description",
  "What to do",
  "When sent",
  "Notes",
]);

function DocTable({ columns, rows, errorTable = false }) {
  return (
    <div
      className="mt-4 max-w-full overflow-x-auto rounded-xl border border-border bg-card"
      tabIndex={errorTable ? 0 : undefined}
      role={errorTable ? "region" : undefined}
      aria-labelledby={errorTable ? "errors" : undefined}
    >
      <table className={`w-full border-collapse text-left type-body-sm ${
        errorTable ? "min-w-[680px]" : "min-w-[480px]"
      }`}>
        <thead>
          <tr className="border-b border-border bg-muted/50">
            {columns.map((column) => (
              <th
                key={column}
                scope="col"
                className={`px-4 py-3 type-eyebrow text-muted-foreground${
                  errorTable && column === "HTTP status"
                    ? " w-28 whitespace-nowrap"
                    : errorTable && column === "code"
                      ? " w-52 whitespace-nowrap"
                      : wideColumns.has(column) ? " w-[40%]" : ""
                }`}
              >
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {rows.map((cells, rowIndex) => (
            <tr key={rowIndex} className="align-top transition-colors hover:bg-muted/30">
              {cells.map((cell, cellIndex) => (
                <td
                  key={cellIndex}
                  className={`px-4 py-3 text-muted-foreground${
                    errorTable && cellIndex < 2 ? " whitespace-nowrap" : ""
                  }`}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function ApiDocsPage() {
  return (
    <div>
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Docs", path: "/docs" },
          { name: "API Reference", path: "/docs/api" },
        ]}
      />
      <article className="[--toc-offset:96px] [&_h1]:scroll-mt-[var(--toc-offset)] [&_h2]:scroll-mt-[var(--toc-offset)] [&_h3]:scroll-mt-[var(--toc-offset)]">
        <header className="max-w-[72ch]">
          <div className="flex flex-wrap items-center gap-3">
            <Badge tone="info">Server-to-Server API</Badge>
            <span className="type-body-sm font-medium text-muted-foreground">
              {apiDocs.planNote}
            </span>
          </div>
          <h1 className="mt-4 type-page-h1 text-foreground">
            {apiDocs.title}
          </h1>
          <p className="mt-4 type-body text-muted-foreground">
            {apiDocs.subtitle}
          </p>
          <div className="marketing-cta mt-6">
            <Button asChild size="lg" variant="primary">
              <Link href="/dashboard/account#api-keys">Manage API keys</Link>
            </Button>
            <Button asChild size="lg" variant="secondary">
              <Link href="/pricing">View plans</Link>
            </Button>
          </div>
        </header>

        <div className="mt-10">
          <div className="xl:hidden">
            <PostToc items={apiDocs.sections} />
          </div>
          <div className="mt-6 grid gap-8 xl:mt-0 xl:grid-cols-[minmax(0,1fr)_200px] xl:gap-10">
          <div className="min-w-0 max-w-[72ch] space-y-12">
            <section aria-labelledby="overview">
              <h2 id="overview" className="type-h2 text-foreground">
                Overview
              </h2>
              <div className="mt-4 space-y-3 type-body text-muted-foreground">
                {apiDocs.overview.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </section>

            <section aria-labelledby="before-you-start">
              <h2 id="before-you-start" className="type-h2 text-foreground">
                Before you start
              </h2>
              <ul className="mt-4 space-y-3 rounded-xl border border-border bg-card p-5 type-body text-muted-foreground">
                {apiDocs.beforeYouStart.map((item) => (
                  <li key={item.label} className="flex flex-wrap items-baseline justify-between gap-2">
                    <span>
                      <strong className="font-semibold text-foreground">{item.label}:</strong>{" "}
                      {item.text}
                    </span>
                    <Link
                      href={item.href}
                      className="font-medium text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      {item.linkLabel}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>

            <section aria-labelledby="authentication">
              <h2 id="authentication" className="type-h2 text-foreground">
                Authentication
              </h2>
              <div className="mt-4 space-y-3 type-body text-muted-foreground">
                {apiDocs.authentication.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <div className="mt-4">
                <ApiCodeBlock
                  label="Authorization header"
                  code="Authorization: Bearer tv_live_your_api_key_here"
                />
              </div>
            </section>

            <section aria-labelledby="base-url">
              <h2 id="base-url" className="type-h2 text-foreground">
                Base URL
              </h2>
              <p className="mt-4 type-body text-muted-foreground">
                Send all Chat API requests over HTTPS to your Tellvira API origin:
              </p>
              <div className="mt-4">
                <ApiCodeBlock label="Base URL" code={apiDocsBaseUrl} />
              </div>
            </section>

            <section aria-labelledby="endpoint">
              <h2 id="endpoint" className="type-h2 text-foreground">
                Endpoint
              </h2>
              <p className="mt-4 type-body text-muted-foreground">
                {apiDocs.endpoint.description}
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-3 rounded-xl border border-border bg-card p-4">
                <Badge tone="info">{apiDocs.endpoint.method}</Badge>
                <code className="break-all type-body-sm font-medium text-foreground">
                  {apiDocs.endpoint.path}
                </code>
              </div>
            </section>

            <section aria-labelledby="headers">
              <h2 id="headers" className="type-h2 text-foreground">
                Headers
              </h2>
              <DocTable
                columns={["Name", "Required", "Value", "Description"]}
                rows={apiDocs.headers.map((header) => [
                  <code key="name" className="font-medium text-foreground">
                    {header.name}
                  </code>,
                  header.required,
                  <code key="value" className="type-body-sm text-foreground">
                    {header.value}
                  </code>,
                  header.description,
                ])}
              />
            </section>

            <section aria-labelledby="body-parameters">
              <h2 id="body-parameters" className="type-h2 text-foreground">
                Body parameters
              </h2>
              <DocTable
                columns={["Name", "Type", "Required", "Description"]}
                rows={apiDocs.bodyParams.map((param) => [
                  <code key="name" className="font-medium text-foreground">
                    {param.name}
                  </code>,
                  <code key="type" className="type-body-sm text-foreground">
                    {param.type}
                  </code>,
                  param.required,
                  param.description,
                ])}
              />
            </section>

            <section aria-labelledby="response">
              <h2 id="response" className="type-h2 text-foreground">
                Response
              </h2>
              <p className="mt-4 type-body text-muted-foreground">
                Successful requests return HTTP <code>200</code> with{" "}
                <code>Content-Type: text/event-stream</code>. Each event includes an{" "}
                <code>event:</code> name and a JSON-encoded <code>data:</code> line.
              </p>
              <DocTable
                columns={["Event", "Payload fields", "When sent"]}
                rows={apiDocs.sseEvents.map((item) => [
                  <code key="event" className="font-medium text-foreground">
                    {item.event}
                  </code>,
                  <code key="payload" className="type-body-sm text-foreground">
                    {item.payload}
                  </code>,
                  item.whenSent,
                ])}
              />
            </section>

            <section aria-labelledby="errors">
              <h2 id="errors" className="type-h2 text-foreground">
                Errors
              </h2>
              <p className="mt-4 type-body text-muted-foreground">
                Failures before streaming begins return standard JSON error envelopes with{" "}
                <code>success: false</code>, <code>responseCode</code>, <code>message</code>,{" "}
                <code>errors</code>, and an optional machine-readable <code>code</code>.
              </p>
              <DocTable
                errorTable
                columns={["HTTP status", "code", "Meaning", "What to do"]}
                rows={apiDocs.errors.map((err) => [
                  <code key="status" className="font-medium text-foreground">
                    {err.status}
                  </code>,
                  err.code === null ? (
                    <span key="code" className="text-muted-foreground">
                      No code
                    </span>
                  ) : (
                    <code key="code" className="type-body-sm text-foreground">
                      {err.code}
                    </code>
                  ),
                  err.meaning,
                  err.action,
                ])}
              />
            </section>

            <section aria-labelledby="rate-limits">
              <h2 id="rate-limits" className="type-h2 text-foreground">
                Rate limits
              </h2>
              <DocTable
                columns={["Scope", "Limit", "Notes"]}
                rows={apiDocs.rateLimits.map((item) => [
                  <span key="scope" className="font-medium text-foreground">
                    {item.scope}
                  </span>,
                  item.limit,
                  item.notes,
                ])}
              />
            </section>

            <section aria-labelledby="examples">
              <h2 id="examples" className="type-h2 text-foreground">
                Examples
              </h2>
              <div className="mt-4">
                <ApiExampleTabs examples={apiDocs.examples} />
              </div>
            </section>

            <section aria-labelledby="best-practices">
              <h2 id="best-practices" className="type-h2 text-foreground">
                Best practices
              </h2>
              <ul className="mt-4 list-disc space-y-2.5 pl-5 type-body text-muted-foreground">
                {apiDocs.bestPractices.map((tip) => (
                  <li key={tip}>{tip}</li>
                ))}
              </ul>
            </section>
          </div>
          <div className="hidden xl:block">
            <PostToc items={apiDocs.sections} />
          </div>
          </div>
        </div>
      </article>
    </div>
  );
}
