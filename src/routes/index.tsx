import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowRight, Pause, Play, ShieldCheck, Tag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { brand, images, products } from "@/lib/store-data";
import { ProductCard } from "@/components/store/store";
import {
  RuntimeCalculator,
  Scenarios,
  Comparison,
  Reviews,
  Guides,
  FAQ,
  TrustStrip,
} from "@/components/store/sections";
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: `${brand} | Good energy. Wherever life goes.` },
      {
        name: "description",
        content:
          "Portable power stations, home backup, and solar energy. Discover a brighter way to power your everyday and your getaway.",
      },
      { property: "og:title", content: `${brand} | Power your possibilities` },
      {
        property: "og:description",
        content: "Clean, dependable energy for home, outdoors, and everything in between.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "preload", as: "image", href: images.heroSmall }],
  }),
  component: Home,
});
const slides = [
  {
    eyebrow: "INTRODUCING HOME 4K",
    title: (
      <>
        Power your home.
        <br />
        Keep life on.
      </>
    ),
    subtitle: "Big power. Quiet confidence. Meet the next generation of home backup.",
    image: images.hero,
    small: images.heroSmall,
    id: "home-4k",
    secondary: "Discover home power",
    category: "Home",
  },
  {
    eyebrow: "YOUR NEXT ADVENTURE, POWERED",
    title: (
      <>
        Go further.
        <br />
        Stay connected.
      </>
    ),
    subtitle: "Bring the comforts of home to the places that feel nothing like it.",
    image: images.rvLarge,
    small: images.rv,
    id: "terra-2k",
    secondary: "Explore portable power",
    category: "Portable",
  },
  {
    eyebrow: "GOOD ENERGY STARTS HERE",
    title: (
      <>
        Catch more sun.
        <br />
        Power more life.
      </>
    ),
    subtitle: "Turn a little sunshine into a whole world of possibilities.",
    image: images.gardenLarge,
    small: images.garden,
    id: "solar-400",
    secondary: "Explore solar energy",
    category: "Solar",
  },
];
function Home() {
  const [slide, setSlide] = useState(0);
  const [pause, setPause] = useState(false);
  const [hover, setHover] = useState(false);
  const [filter, setFilter] = useState("All");
  const [seconds, setSeconds] = useState(3 * 86400 + 14 * 3600 + 32 * 60 + 18);
  useEffect(() => {
    if (pause || hover || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setSlide((s) => (s + 1) % 3), 6500);
    return () => clearInterval(t);
  }, [pause, hover]);
  useEffect(() => {
    const end = Date.now() + seconds * 1000;
    const t = setInterval(
      () => setSeconds(Math.max(0, Math.floor((end - Date.now()) / 1000))),
      1000,
    );
    return () => clearInterval(t);
  }, []);
  const current = slides[slide] ?? slides[0];
  if (!current) return null;
  return (
    <main>
      <section
        className="hero"
        aria-label="Featured power solutions"
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
      >
        <img
          key={current.image}
          className="hero-photo"
          src={current.image}
          srcSet={`${current.small} 1600w, ${current.image} 3840w`}
          sizes="100vw"
          alt={
            slide === 0
              ? "A sunlit modern kitchen with a white home battery next to a refrigerator"
              : slide === 1
                ? "A campervan beside the ocean with portable power"
                : "Solar panels in a sunlit garden"
          }
          fetchPriority="high"
        />
        <div className="store-container hero-content">
          <p className="eyebrow">{current.eyebrow}</p>
          <h1>{current.title}</h1>
          <p className="subtitle">{current.subtitle}</p>
          <div className="hero-actions">
            <Button asChild variant="pill" size="pill">
              <Link to="/products/$id" params={{ id: current.id }}>
                Shop now <ArrowRight />
              </Link>
            </Button>
            <Button asChild variant="pillOutline" size="pill">
              <Link to="/collections" search={{ category: current.category }}>
                {current.secondary}
              </Link>
            </Button>
          </div>
          <p className="hero-footnote">
            <ShieldCheck className="size-3" /> Built to last. Backed by a 5-year warranty.
          </p>
        </div>
        <div className="hero-dots">
          {slides.map((_, i) => (
            <Button
              key={i}
              variant="ghost"
              size="tool"
              className="p-0"
              aria-label={`Show slide ${i + 1}`}
              aria-pressed={slide === i}
              onClick={() => setSlide(i)}
            >
              <span className={`dot ${slide === i ? "active" : ""}`} />
            </Button>
          ))}
          <Button
            variant="ghost"
            aria-label={pause ? "Play slideshow" : "Pause slideshow"}
            onClick={() => setPause(!pause)}
          >
            {pause ? <Play className="size-3" /> : <Pause className="size-3" />}
          </Button>
        </div>
      </section>
      <TrustStrip />
      <section className="sale">
        <div className="store-container sale-inner">
          <div className="sale-label">
            <Tag className="size-7" />
            <div>
              <h3>A brighter winter. Up to 30% off.</h3>
              <p>More power for less. Make the most of the season.</p>
            </div>
          </div>
          <div className="countdown" aria-label="Sale countdown">
            {[
              [Math.floor(seconds / 86400), "DAYS"],
              [Math.floor((seconds % 86400) / 3600), "HRS"],
              [Math.floor((seconds % 3600) / 60), "MIN"],
              [seconds % 60, "SEC"],
            ].map(([n, label]) => (
              <div key={label}>
                <b>{String(n).padStart(2, "0")}</b>
                <small>{label}</small>
              </div>
            ))}
          </div>
          <Button asChild variant="inverse" size="pill">
            <Link to="/collections" search={{ category: "Sale" }}>
              Shop the sale <ArrowRight />
            </Link>
          </Button>
        </div>
      </section>
      <section className="section">
        <div className="store-container">
          <div className="section-heading">
            <div>
              <p className="eyebrow">GOOD ENERGY. IN EVERY FORM.</p>
              <h2>Find your power.</h2>
            </div>
            <Link to="/collections" className="text-xs text-primary flex gap-2 items-center">
              Shop all products <ArrowRight className="size-4" />
            </Link>
          </div>
          <div className="category-grid">
            {[
              {
                title: "Portable power",
                text: "For wherever life takes you.",
                image: images.portable,
                category: "Portable",
              },
              {
                title: "Home backup",
                text: "Keep home feeling like home.",
                image: images.home,
                category: "Home",
              },
              {
                title: "Solar panels",
                text: "A little sun. Endless possibility.",
                image: images.solar,
                category: "Solar",
              },
              {
                title: "Accessories",
                text: "Make your power go further.",
                image: images.compact,
                category: "Chargers",
              },
            ].map((c) => (
              <Link
                key={c.title}
                to="/collections"
                search={{ category: c.category }}
                className="category"
              >
                <img src={c.image} alt={c.title} loading="lazy" />
                <h3>{c.title}</h3>
                <p>{c.text}</p>
                <span className="arrow">
                  <ArrowRight className="size-3" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="section pt-0">
        <div className="store-container">
          <div className="section-heading">
            <div>
              <p className="eyebrow">TRIED. TRUSTED. TAKEN EVERYWHERE.</p>
              <h2>The crowd favorites.</h2>
            </div>
            <div className="filters">
              {["All", "Portable", "Home", "Solar", "Chargers"].map((f) => (
                <Button
                  variant="filter"
                  data-active={filter === f}
                  aria-pressed={filter === f}
                  key={f}
                  onClick={() => setFilter(f)}
                >
                  {f}
                </Button>
              ))}
            </div>
          </div>
          <div className="product-grid">
            {(filter === "All"
              ? products.slice(0, 4)
              : products.filter((p) => p.category === filter)
            ).map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>
      <RuntimeCalculator />
      <Scenarios />
      <Comparison />
      <Reviews />
      <Guides />
      <FAQ />
    </main>
  );
}
