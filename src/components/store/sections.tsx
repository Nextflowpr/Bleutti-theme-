import { useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Refrigerator,
  Wifi,
  BatteryCharging,
  Sun,
  ShieldCheck,
  Truck,
  Zap,
  CheckCircle2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { products, images, appliances, runtimeHours, faq, guides, money } from "@/lib/store-data";
export function RuntimeCalculator() {
  const [capacity, setCapacity] = useState(2048);
  const [selected, setSelected] = useState(["fridge", "router", "lights"]);
  const load = appliances.filter((a) => selected.includes(a.id)).reduce((s, a) => s + a.watts, 0);
  return (
    <section className="section calculator-section">
      <div className="store-container calculator-layout">
        <div>
          <p className="eyebrow">KNOW YOUR POWER</p>
          <h2>
            A little planning.
            <br />A lot of peace of mind.
          </h2>
          <p>
            From your morning coffee to a good night’s sleep.
            <br />
            See how long your essentials can keep going.
          </p>
          <Button asChild variant="link" className="px-0 mt-5">
            <Link to="/collections">
              Find your perfect match <ArrowRight />
            </Link>
          </Button>
        </div>
        <div className="calculator">
          <label htmlFor="capacity">Choose your power station</label>
          <select
            id="capacity"
            className="field mt-2"
            value={capacity}
            onChange={(e) => setCapacity(Number(e.target.value))}
          >
            <option value={512}>Terra Mini · 512Wh</option>
            <option value={1024}>Terra 1K · 1,024Wh</option>
            <option value={2048}>Terra 2K · 2,048Wh</option>
            <option value={4096}>Home 4K · 4,096Wh</option>
            <option value={8192}>Home 8K · 8,192Wh</option>
          </select>
          <div className="appliances">
            {appliances.map((a) => (
              <label className="appliance" key={a.id}>
                <input
                  type="checkbox"
                  checked={selected.includes(a.id)}
                  onChange={() =>
                    setSelected((s) =>
                      s.includes(a.id) ? s.filter((id) => id !== a.id) : [...s, a.id],
                    )
                  }
                />
                <span>
                  {a.name}
                  <small>{a.watts}W</small>
                </span>
              </label>
            ))}
          </div>
          <div className="runtime">
            <div>
              <p>Estimated runtime</p>
              <strong aria-live="polite">
                {load ? runtimeHours(capacity, load) : "—"} <span className="text-base">hours</span>
              </strong>
            </div>
            <span className="text-xs text-muted-foreground">{load}W total draw</span>
          </div>
          <div className="progress">
            <div className="progress-fill" />
          </div>
          <p className="text-[9px] text-muted-foreground mt-3">
            Estimate includes 15% conversion loss. Actual runtime may vary.
          </p>
        </div>
      </div>
    </section>
  );
}
export function Scenarios({ standalone = false }: { standalone?: boolean }) {
  const tiles = [
    { title: "Home backup", image: images.heroSmall, category: "Home" },
    { title: "RV & road trips", image: images.rv, category: "Portable" },
    { title: "Outdoor exploration", image: images.camping, category: "Portable" },
    { title: "Power on when it’s off", image: images.cabin, category: "Home" },
    { title: "Catch more sun", image: images.garden, category: "Solar" },
  ];
  return (
    <section className="section">
      <div className="store-container">
        <div className="section-heading">
          <div>
            <p className="eyebrow">POWER YOUR EVERYDAY. AND YOUR GETAWAY.</p>
            {standalone ? (
              <h1 className="text-4xl font-bold">Power solutions for every scenario.</h1>
            ) : (
              <h2>
                Life happens everywhere.
                <br />
                Your power should, too.
              </h2>
            )}
          </div>
          <p>At home. Off-grid. Always ready.</p>
        </div>
        <div className="bento">
          {tiles.map((t) => (
            <Link
              key={t.title}
              to="/collections"
              search={{ category: t.category }}
              className="scenario"
            >
              <img
                src={t.image}
                alt={
                  t.title === "Home backup"
                    ? "Home battery beside a refrigerator"
                    : `${t.title} with a portable clean energy solution`
                }
                loading="lazy"
              />
              <div className="scenario-caption">
                <h3>{t.title}</h3>
                <ArrowRight className="size-5" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
export function Comparison() {
  return (
    <section className="section">
      <div className="store-container">
        <div className="section-heading">
          <div>
            <p className="eyebrow">A POWER STATION FOR YOU</p>
            <h2>Find your kind of power.</h2>
          </div>
          <Link to="/collections" className="text-primary text-xs flex gap-2 items-center">
            Compare all products <ArrowRight className="size-4" />
          </Link>
        </div>
        <div className="table-wrap">
          <table className="comparison">
            <thead>
              <tr>
                <th>At a glance</th>
                {[products[3], products[0], products[1]].map(
                  (p) =>
                    p && (
                      <th key={p.id}>
                        <img src={p.image} alt={p.name} loading="lazy" />
                        {p.name}
                      </th>
                    ),
                )}
              </tr>
            </thead>
            <tbody>
              {[
                ["Capacity", "512Wh", "2,048Wh", "4,096Wh"],
                ["AC output", "600W", "2,400W", "4,000W"],
                ["Cell chemistry", "LiFePO₄", "LiFePO₄", "LiFePO₄"],
                ["Solar charging", "✓", "✓", "✓"],
                ["Warranty", "5 years", "5 years", "5 years"],
                ["Best for", "Weekend escapes", "Everyday & adventures", "Whole-home essentials"],
              ].map((row) => (
                <tr key={row[0]}>
                  {row.map((cell, i) => (
                    <td key={i} className={cell === "✓" ? "text-success font-bold" : ""}>
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
              <tr>
                <td>Starting at</td>
                {[products[3], products[0], products[1]].map(
                  (p) =>
                    p && (
                      <td key={p.id}>
                        <b>{money(p.price)}</b>
                        <Button asChild variant="link" className="block mx-auto mt-2">
                          <Link to="/products/$id" params={{ id: p.id }}>
                            Shop now →
                          </Link>
                        </Button>
                      </td>
                    ),
                )}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
export function Reviews() {
  return (
    <>
      <div className="stats">
        <div className="store-container stats-grid">
          {[
            ["4,000+", "Battery cycles. Built to last."],
            ["5 years", "Confidence, guaranteed."],
            ["150K+", "Lives powered. And counting."],
            ["4.9/5", "Good energy. Great reviews."],
          ].map(([n, text]) => (
            <div key={n}>
              <strong>{n}</strong>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </div>
      <section className="section">
        <div className="store-container">
          <div className="section-heading">
            <div>
              <p className="eyebrow">REAL PEOPLE. REAL PEACE OF MIND.</p>
              <h2>Good energy travels fast.</h2>
            </div>
            <p>Stories from our community.</p>
          </div>
          <div className="reviews-grid">
            {[
              {
                quote:
                  "The lights went out. Our evening didn’t. The fridge kept running, dinner happened, and the kids barely noticed.",
                name: "Alex M.",
                product: "Home 4K",
              },
              {
                quote:
                  "One less thing to worry about on the road. We charged our gear all weekend and came home with power to spare.",
                name: "Jordan L.",
                product: "Terra 2K",
              },
              {
                quote:
                  "Quiet, easy to carry, and ready whenever we are. This little station has earned a permanent spot in our van.",
                name: "Sam R.",
                product: "Terra Mini",
              },
            ].map((r) => (
              <article className="review" key={r.name}>
                <span className="stars">★★★★★</span>
                <blockquote>“{r.quote}”</blockquote>
                <b>{r.name}</b>
                <p>{r.product}</p>
                <span className="verified text-[10px]">
                  <CheckCircle2 className="size-3" /> Verified buyer · Sample review
                </span>
              </article>
            ))}
          </div>
          <div className="press" aria-label="Original editorial publication names">
            <span>FIELDNOTES</span>
            <span className="font-serif italic">The Modern Home</span>
            <span>OFFGRID.</span>
            <span className="font-serif">NEXT ENERGY</span>
          </div>
          <p className="text-center text-[9px] text-muted-foreground mt-3">
            Illustrative publication marks
          </p>
        </div>
      </section>
    </>
  );
}
export function Guides({ standalone = false }: { standalone?: boolean }) {
  return (
    <section className="section bg-secondary">
      <div className="store-container">
        <div className="section-heading">
          <div>
            <p className="eyebrow">THE BRIGHT SIDE</p>
            {standalone ? (
              <h1 className="text-4xl font-bold">A little insight. More possibilities.</h1>
            ) : (
              <h2>A little insight. More possibilities.</h2>
            )}
          </div>
          {!standalone && (
            <Link to="/guides" className="text-xs text-primary flex items-center gap-2">
              Explore the journal <ArrowRight className="size-4" />
            </Link>
          )}
        </div>
        <div className="articles-grid">
          {guides.map((g) => (
            <Link className="article" key={g.id} to="/guides/$id" params={{ id: g.id }}>
              <img src={g.image} alt={g.title} loading="lazy" />
              <small>{g.category}</small>
              <h3>{g.title}</h3>
              <p>
                {g.time} min read <span className="ml-3">→</span>
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
export function FAQ() {
  return (
    <section className="section">
      <div className="store-container faq-layout">
        <div>
          <p className="eyebrow">LET’S CLEAR THINGS UP</p>
          <h2>
            Good questions.
            <br />
            Straight answers.
          </h2>
          <p>Still wondering about something?</p>
          <Button asChild variant="link" className="px-0 mt-3">
            <Link to="/support">
              We’re here to help <ArrowRight />
            </Link>
          </Button>
        </div>
        <div className="faq">
          {faq.map(([q, a]) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
export function TrustStrip() {
  return (
    <div className="trust-strip">
      <div className="store-container trust-grid">
        {[
          { Icon: ShieldCheck, title: "Power that lasts", text: "LiFePO₄ · 4,000+ cycles" },
          {
            Icon: BatteryCharging,
            title: "Less waiting. More doing.",
            text: "Ultra-fast charging",
          },
          { Icon: Truck, title: "Good energy, delivered.", text: "Free shipping on $99+" },
          { Icon: ShieldCheck, title: "We’ve got your back.", text: "5-year warranty" },
        ].map(({ Icon, title, text }) => (
          <div className="trust-item" key={title}>
            <Icon />
            <div>
              <b>{title}</b>
              <span>{text}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
