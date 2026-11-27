import { createFileRoute } from "@tanstack/react-router";
import { FAQ } from "@/components/store/sections";
export const Route = createFileRoute("/support")({
  head: () => ({
    meta: [
      { title: "Support & peace of mind | VOLTERRA" },
      {
        name: "description",
        content:
          "Answers about power station safety, shipping, solar charging, returns, and warranty.",
      },
      { property: "og:title", content: "We’re here to help | VOLTERRA" },
      { property: "og:description", content: "Good questions. Straight answers." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SupportPage,
});
function SupportPage() {
  return (
    <main>
      <section className="section bg-secondary">
        <div className="store-container">
          <p className="eyebrow">GOOD ENERGY. GREAT SUPPORT.</p>
          <h1 className="text-4xl font-bold">We’ve got your back.</h1>
          <p className="text-muted-foreground mt-5 max-w-xl">
            Find answers below. Contact details, product manuals, and order assistance will be
            available when this store opens.
          </p>
        </div>
      </section>
      <FAQ />
    </main>
  );
}
