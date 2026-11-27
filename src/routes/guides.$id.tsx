import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { guides } from "@/lib/store-data";
import { Button } from "@/components/ui/button";
export const Route = createFileRoute("/guides/$id")({
  loader: ({ params }) => {
    const guide = guides.find((g) => g.id === params.id);
    if (!guide) throw notFound();
    return { guide };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.guide.title ?? "Guide unavailable"} | VOLTERRA` },
      { name: "description", content: "Practical ideas for a life powered by cleaner energy." },
      { property: "og:title", content: loaderData?.guide.title ?? "Energy guides | VOLTERRA" },
      {
        property: "og:description",
        content: "Thoughtful advice for home, outdoors, and solar energy.",
      },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: GuidePage,
});
function GuidePage() {
  const { guide: g } = Route.useLoaderData();
  return (
    <main className="section">
      <article className="store-container guide-page">
        <p className="eyebrow">
          {g.category} · {g.time} MIN READ
        </p>
        <h1>{g.title}</h1>
        <p>A little preparation makes room for a lot more possibility.</p>
        <img src={g.image} alt={g.title} />
        <h2>Start with what matters most.</h2>
        <p>
          {g.id === "home-backup"
            ? "Make a list of the essentials you want to keep running during an outage: your refrigerator, router, lights, and medical devices. Check each device’s rated power and allow extra headroom for startup surges."
            : g.id === "off-grid"
              ? "Start with a simple gear list: phones, camera batteries, lights, and a small cooler. Check the daily energy needs of each item before choosing a portable power station."
              : "Solar charging begins with three things: a compatible panel, direct sunshine, and a clear view of the sky. Check your power station’s solar voltage and input limits before connecting anything."}
        </p>
        <h2>Know your energy needs.</h2>
        <p>
          Watts describe how much power an appliance uses. Watt-hours describe how much energy a
          battery stores. Divide usable watt-hours by the combined appliance watts to estimate
          runtime, and leave room for conversion loss and changing conditions.
        </p>
        <h2>Make room for the unexpected.</h2>
        <p>
          Keep your equipment dry, ventilated, and accessible. Read the manual before use, check
          cables for damage, and never exceed a device’s output limits. A battery station should
          never be connected directly to home wiring without an approved transfer system installed
          by a qualified electrician.
        </p>
        <Button asChild variant="pill" size="pill" className="mt-6">
          <Link to="/collections">Find your power →</Link>
        </Button>
      </article>
    </main>
  );
}
