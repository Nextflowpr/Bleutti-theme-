import { createFileRoute } from "@tanstack/react-router";
import { Scenarios, RuntimeCalculator } from "@/components/store/sections";
export const Route = createFileRoute("/scenarios")({
  head: () => ({
    meta: [
      { title: "Power for home, RV & outdoors | VOLTERRA" },
      {
        name: "description",
        content:
          "Discover clean energy solutions for home backup, road trips, camping, and solar living.",
      },
      { property: "og:title", content: "Power for every scenario | VOLTERRA" },
      { property: "og:description", content: "At home. Off-grid. Always ready." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ScenarioPage,
});
function ScenarioPage() {
  return (
    <main>
      <Scenarios standalone />
      <RuntimeCalculator />
    </main>
  );
}
