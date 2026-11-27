import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ProductCard } from "@/components/store/store";
import { products, brand } from "@/lib/store-data";
import { Button } from "@/components/ui/button";
export const Route = createFileRoute("/collections")({
  validateSearch: (s: Record<string, unknown>): { category?: string } =>
    typeof s["category"] === "string" ? { category: s["category"] } : {},
  head: () => ({
    meta: [
      { title: `Shop power stations & solar panels | ${brand}` },
      {
        name: "description",
        content:
          "Compare portable power stations, home backup batteries, solar panels, and charging accessories.",
      },
      { property: "og:title", content: `Find your power | ${brand}` },
      { property: "og:description", content: "Explore the complete clean energy collection." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Collection,
});
function Collection() {
  const { category = "All" } = Route.useSearch();
  const [type, setType] = useState<string[]>([]);
  const [sort, setSort] = useState("featured");
  const [capacity, setCapacity] = useState("all");
  const [output, setOutput] = useState("all");
  const [maxPrice, setMaxPrice] = useState(6000);
  const list = products
    .filter(
      (p) =>
        (category === "All" ||
          category === "Sale" ||
          (category === "New" && p.badge === "NEW") ||
          p.category === category) &&
        (!type.length || type.includes(p.category)) &&
        (capacity === "all" ||
          (capacity === "small" && p.wh <= 1024) ||
          (capacity === "large" && p.wh > 1024)) &&
        (output === "all" || p.watts >= Number(output)) &&
        p.price <= maxPrice,
    )
    .sort((a, b) =>
      sort === "low"
        ? a.price - b.price
        : sort === "high"
          ? b.price - a.price
          : sort === "rating"
            ? b.rating - a.rating
            : 0,
    );
  return (
    <main className="section">
      <div className="store-container">
        <p className="eyebrow">FIND YOUR KIND OF ENERGY</p>
        <div className="section-heading">
          <div>
            <h1 className="text-4xl font-bold">
              {category === "All"
                ? "Power your possibilities."
                : category === "Sale"
                  ? "A brighter price."
                  : category === "New"
                    ? "The next generation."
                    : `${category} power.`}
            </h1>
            <p>Dependable energy. Thoughtfully designed.</p>
          </div>
          <label className="flex items-center gap-3 text-xs">
            Sort by
            <select className="field" value={sort} onChange={(e) => setSort(e.target.value)}>
              <option value="featured">Featured</option>
              <option value="low">Price: low to high</option>
              <option value="high">Price: high to low</option>
              <option value="rating">Top rated</option>
            </select>
          </label>
        </div>
        <div className="collection-layout">
          <aside className="filter-sidebar">
            <div>
              <h3>Product type</h3>
              {["Portable", "Home", "Solar", "Chargers"].map((t) => (
                <label key={t}>
                  <input
                    type="checkbox"
                    checked={type.includes(t)}
                    onChange={() =>
                      setType((v) => (v.includes(t) ? v.filter((x) => x !== t) : [...v, t]))
                    }
                  />
                  {t}
                </label>
              ))}
            </div>
            <div>
              <h3>Battery capacity</h3>
              <select
                aria-label="Battery capacity filter"
                className="field text-xs"
                value={capacity}
                onChange={(e) => setCapacity(e.target.value)}
              >
                <option value="all">All capacities</option>
                <option value="small">Up to 1,024Wh</option>
                <option value="large">Over 1,024Wh</option>
              </select>
            </div>
            <div>
              <h3>Output</h3>
              <select
                className="field text-xs"
                aria-label="Output filter"
                value={output}
                onChange={(e) => setOutput(e.target.value)}
              >
                <option value="all">All outputs</option>
                <option value="1800">1,800W and above</option>
                <option value="4000">4,000W and above</option>
              </select>
            </div>
            <div>
              <h3>Maximum price · ${maxPrice.toLocaleString()}</h3>
              <input
                type="range"
                aria-label="Maximum price"
                min={250}
                max={6000}
                step={50}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
              />
            </div>
            <Button
              variant="link"
              className="px-0"
              onClick={() => {
                setType([]);
                setCapacity("all");
                setOutput("all");
                setMaxPrice(6000);
              }}
            >
              Clear filters
            </Button>
          </aside>
          <div>
            <p className="text-xs text-muted-foreground mb-5">{list.length} products</p>
            <div className="product-grid">
              {list.map((p) => (
                <ProductCard product={p} key={p.id} />
              ))}
            </div>
            {!list.length && (
              <div className="empty-state">
                <h3>No products match these filters.</h3>
                <p className="mt-3 text-muted-foreground">Try a different capacity or price.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
