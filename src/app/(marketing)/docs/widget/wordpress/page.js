import Link from "next/link";
import { ApiCodeBlock } from "@/components/marketing/ApiCodeBlock";
import { Breadcrumbs } from "@/components/marketing/Breadcrumbs";
import { widgetOverviewDoc, wordpressDoc } from "@/content/widgetDocs";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "WordPress Widget Installation",
  description:
    "Add the Tellvira chat widget to WordPress using WPCode or your classic theme footer.php file.",
  path: "/docs/widget/wordpress",
});

export default function WordPressDocsPage() {
  return (
    <article className="max-w-[72ch] space-y-10">
      <div>
        <Breadcrumbs
          items={[
            { name: "Home", path: "/" },
            { name: "Docs", path: "/docs" },
            { name: "Widget", path: "/docs/widget" },
            { name: "WordPress", path: "/docs/widget/wordpress" },
          ]}
        />
        <header className="max-w-[72ch]">
          <h1 className="type-page-h1 text-foreground">
            {wordpressDoc.title}
          </h1>
          <p className="mt-4 type-body text-muted-foreground">
            {wordpressDoc.subtitle}
          </p>
        </header>
      </div>

      <ApiCodeBlock label="Install snippet" code={widgetOverviewDoc.snippet} />

      <section aria-labelledby="method-a" className="space-y-3">
        <h2 id="method-a" className="type-h2 text-foreground">
          {wordpressDoc.methodA.title}
        </h2>
        <p className="type-body text-muted-foreground">{wordpressDoc.methodA.note}</p>
        <ol className="list-decimal space-y-2.5 pl-5 type-body text-muted-foreground">
          {wordpressDoc.methodA.steps.map((step) => (
            <li key={step.lead}>
              <strong className="font-semibold text-foreground">{step.lead}</strong> {step.body}
            </li>
          ))}
        </ol>
        <p className="type-body text-muted-foreground">{wordpressDoc.methodA.footer}</p>
      </section>

      <section aria-labelledby="method-b" className="space-y-3">
        <h2 id="method-b" className="type-h2 text-foreground">
          {wordpressDoc.methodB.title}
        </h2>
        <ol className="list-decimal space-y-2.5 pl-5 type-body text-muted-foreground">
          {wordpressDoc.methodB.steps.map((step) => (
            <li key={step.lead}>
              <strong className="font-semibold text-foreground">{step.lead}</strong> {step.body}
            </li>
          ))}
        </ol>
        <aside
          aria-label="Theme editing warning"
          className="rounded-xl border border-warning/25 bg-warning-bg p-4 type-body text-warning-foreground"
        >
          {wordpressDoc.methodB.warning}
        </aside>
      </section>

      <section aria-labelledby="after-installing" className="space-y-3">
        <h2 id="after-installing" className="type-h2 text-foreground">
          After installing
        </h2>
        <ul className="list-disc space-y-2.5 pl-5 type-body text-muted-foreground">
          {wordpressDoc.afterInstalling.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p className="type-body text-muted-foreground">
          Still stuck?{" "}
          <Link className="marketing-action" href="/contact">Contact support</Link>
        </p>
      </section>
    </article>
  );
}
