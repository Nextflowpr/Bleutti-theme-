import { createFileRoute } from "@tanstack/react-router";
export const Route = createFileRoute("/legal")({
  validateSearch: (s: Record<string, unknown>): { section?: string } =>
    typeof s["section"] === "string" ? { section: s["section"] } : {},
  head: () => ({
    meta: [
      { title: "Privacy & storefront terms | VOLTERRA" },
      {
        name: "description",
        content: "Information about this demonstration storefront and essential browser storage.",
      },
      { property: "og:title", content: "Privacy & terms | VOLTERRA" },
      { property: "og:description", content: "Clear information about this store preview." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: LegalPage,
});
function LegalPage() {
  const { section } = Route.useSearch();
  return (
    <main className="section">
      <div className="store-container guide-page">
        <p className="eyebrow">THE DETAILS MATTER</p>
        <h1>{section === "terms" ? "Storefront terms" : "Your privacy matters."}</h1>
        <p>
          This is a demonstration storefront. Product prices, specifications, reviews, sale timing,
          and promotional claims are sample content and are not an offer to sell.
        </p>
        <h2>Orders and payments</h2>
        <p>
          This preview does not accept payments or place orders. Newsletter subscriptions and
          customer accounts are not connected to a service.
        </p>
        <h2>Essential storage</h2>
        <p>
          The site stores your cookie preference for the current visit in your browser. The shopping
          bag stays in memory and clears when the page is reloaded. No advertising cookies are set
          by this theme.
        </p>
        <h2>Before launch</h2>
        <p>
          Final product specifications, business contact details, warranty coverage, shipping
          information, return terms, and the complete privacy policy must be supplied before orders
          are enabled.
        </p>
      </div>
    </main>
  );
}
