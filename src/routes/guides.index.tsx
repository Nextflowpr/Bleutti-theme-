import { createFileRoute } from "@tanstack/react-router";
import { Guides, FAQ } from "@/components/store/sections";
export const Route = createFileRoute("/guides/")({
  head: () => ({
    meta: [
      { title: "The Bright Side · Energy guides | VOLTERRA" },
      {
        name: "description",
        content:
          "Ideas and practical guides for home backup, off-grid adventures, and solar energy.",
      },
      { property: "og:title", content: "The Bright Side | VOLTERRA" },
      { property: "og:description", content: "A little insight. More possibilities." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: GuidesPage,
});
function GuidesPage() {
  return (
    <main>
      <Guides standalone />
      <FAQ />
    </main>
  );
}
