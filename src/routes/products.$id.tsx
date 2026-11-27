import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { CheckCircle2, ShieldCheck, Truck, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { products, brand, money } from "@/lib/store-data";
import { useStore, Quantity, Rating, ProductCard } from "@/components/store/store";
export const Route = createFileRoute("/products/$id")({
  loader: ({ params }) => {
    const product = products.find((p) => p.id === params.id);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.product.name ?? "Product unavailable"} | ${brand}` },
      {
        name: "description",
        content: loaderData?.product.description ?? "Explore clean energy solutions.",
      },
      { property: "og:title", content: `${loaderData?.product.name ?? "Product"} | ${brand}` },
      {
        property: "og:description",
        content: loaderData?.product.description ?? "Clean dependable power.",
      },
      { property: "og:type", content: "product" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProductPage,
});
function ProductPage() {
  const { product: p } = Route.useLoaderData();
  const [quantity, setQuantity] = useState(1);
  const [view, setView] = useState(0);
  const { add } = useStore();
  return (
    <main>
      <section className="section">
        <div className="store-container">
          <div className="text-xs text-muted-foreground mb-8">
            <Link to="/">Home</Link> /{" "}
            <Link to="/collections" search={{ category: p.category }}>
              {p.category}
            </Link>{" "}
            / {p.name}
          </div>
          <div className="product-page">
            <div>
              <div className="gallery-main">
                <img
                  src={p.image}
                  alt={`${p.name} ${view ? "detail view" : "studio view"}`}
                  className={view ? "object-cover" : "object-contain"}
                />
              </div>
              <div className="gallery-thumbs">
                {["Studio view", "Product detail"].map((label, i) => (
                  <Button
                    key={label}
                    variant={view === i ? "pillOutline" : "ghost"}
                    aria-label={label}
                    aria-pressed={view === i}
                    onClick={() => setView(i)}
                  >
                    <img src={p.image} alt={label} className={i ? "scale-125" : ""} />
                  </Button>
                ))}
              </div>
            </div>
            <div className="buy-box">
              <p className="eyebrow">{p.category.toUpperCase()} POWER, REIMAGINED</p>
              <h1>{p.name}</h1>
              <Rating product={p} />
              <p className="mt-5 text-muted-foreground">{p.description}</p>
              <div className="price">
                <b>{money(p.price)}</b>
                <del>{money(p.oldPrice)}</del>
                <span className="text-xs text-primary">Save {money(p.oldPrice - p.price)}</span>
              </div>
              <ul>
                <li>{p.watts.toLocaleString()}W reliable rated output</li>
                <li>
                  {p.wh
                    ? `${p.wh.toLocaleString()}Wh capacity for everyday essentials`
                    : "Lightweight, portable design"}
                </li>
                <li>
                  {p.wh
                    ? "Long-life LiFePO₄ battery chemistry"
                    : "Clean energy, wherever life goes"}
                </li>
                <li>Thoughtfully designed for simple setup</li>
              </ul>
              <span className="text-success text-xs flex gap-2 items-center mt-4">
                <CheckCircle2 className="size-4" /> In stock · Demonstration catalog
              </span>
              <Quantity value={quantity} onChange={setQuantity} />
              <Button
                variant="pill"
                size="pill"
                className="w-full"
                onClick={() => add(p.id, quantity)}
              >
                Add to cart · {money(p.price * quantity)} <ShoppingBag />
              </Button>
              <div className="flex justify-between gap-3 mt-6 text-[10px] text-muted-foreground">
                <span className="flex gap-2 items-center">
                  <Truck className="size-4" /> Free shipping on $99+
                </span>
                <span className="flex gap-2 items-center">
                  <ShieldCheck className="size-4" /> 5-year warranty
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="section bg-secondary">
        <div className="store-container grid md:grid-cols-2 gap-12">
          <div>
            <h2>Made for the way you live.</h2>
            <p className="text-muted-foreground mt-5">
              Quiet energy. Intuitive controls. Dependable performance. Every detail comes together
              to keep your day moving.
            </p>
            <h3 className="mt-8">What’s in the box</h3>
            <ul className="text-sm text-muted-foreground mt-4 leading-8">
              <li>1 × {p.name}</li>
              <li>1 × {p.category === "Solar" ? "Solar connection cable" : "Charging cable"}</li>
              <li>1 × Quick start guide</li>
              <li>1 × Warranty information</li>
            </ul>
          </div>
          <div>
            <h3>Technical specifications</h3>
            <table className="w-full text-sm mt-5">
              <tbody>
                {[
                  ["Model", p.name],
                  ["Output", `${p.watts}W`],
                  ["Capacity", p.wh ? `${p.wh}Wh` : "Not applicable"],
                  ["Battery chemistry", p.wh ? "LiFePO₄" : "Not applicable"],
                  ["Warranty", "5 years"],
                ].map(([key, value]) => (
                  <tr key={key} className="border-b border-border">
                    <th className="text-left py-4 font-medium">{key}</th>
                    <td className="text-right">{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="store-container">
          <h2>Community notes.</h2>
          <div className="mt-6 flex gap-4 items-center">
            <Rating product={p} />
            <span className="text-xs text-muted-foreground">
              Illustrative ratings for this preview.
            </span>
          </div>
        </div>
      </section>
      <section className="section pt-0">
        <div className="store-container">
          <h2 className="mb-8">More good energy.</h2>
          <div className="product-grid">
            {products
              .filter((x) => x.id !== p.id)
              .slice(0, 4)
              .map((x) => (
                <ProductCard key={x.id} product={x} />
              ))}
          </div>
        </div>
      </section>
    </main>
  );
}
