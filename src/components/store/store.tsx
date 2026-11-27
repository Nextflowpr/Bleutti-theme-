import { createContext, useContext, useState, useEffect, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import {
  Zap,
  Search,
  UserRound,
  ShoppingBag,
  Menu,
  ChevronDown,
  ArrowRight,
  Minus,
  Plus,
  Trash2,
  MessageCircle,
  ArrowUp,
  ShieldCheck,
  Check,
  Globe,
  Facebook,
  Instagram,
  Youtube,
  Linkedin,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Sheet, SheetContent, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { brand, products, money, subtotal, type Product } from "@/lib/store-data";

type CartItem = { id: string; quantity: number };
type StoreValue = {
  cart: CartItem[];
  add: (id: string, quantity?: number) => void;
  quick: (p: Product) => void;
  openCart: () => void;
};
const StoreContext = createContext<StoreValue>({
  cart: [],
  add: () => {},
  quick: () => {},
  openCart: () => {},
});
export const useStore = () => useContext(StoreContext);
export function StoreProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [quickProduct, setQuickProduct] = useState<Product | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [checkout, setCheckout] = useState(false);
  const add = (id: string, q = 1) => {
    setCart((items) =>
      items.some((i) => i.id === id)
        ? items.map((i) => (i.id === id ? { ...i, quantity: i.quantity + q } : i))
        : [...items, { id, quantity: q }],
    );
    setQuickProduct(null);
    setCartOpen(true);
    setCheckout(false);
  };
  const total = subtotal(cart);
  return (
    <StoreContext.Provider
      value={{
        cart,
        add,
        quick: (p) => {
          setQuickProduct(p);
          setQuantity(1);
        },
        openCart: () => {
          setCartOpen(true);
          setCheckout(false);
        },
      }}
    >
      {children}
      <Dialog
        open={!!quickProduct}
        onOpenChange={(open) => {
          if (!open) setQuickProduct(null);
        }}
      >
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-auto">
          <DialogTitle>Meet {quickProduct?.name}</DialogTitle>
          <DialogDescription>Portable energy, thoughtfully designed.</DialogDescription>
          {quickProduct && (
            <div className="quick-layout">
              <img src={quickProduct.image} alt={quickProduct.name} />
              <div>
                <Rating product={quickProduct} />
                <div className="price">
                  <b>{money(quickProduct.price)}</b>
                  <del>{money(quickProduct.oldPrice)}</del>
                </div>
                <p className="text-sm text-muted-foreground">{quickProduct.description}</p>
                <ul className="mt-5 list-disc pl-4">
                  <li>{quickProduct.watts.toLocaleString()}W rated output</li>
                  <li>
                    {quickProduct.wh
                      ? `${quickProduct.wh.toLocaleString()}Wh battery capacity`
                      : "Foldable, travel-ready design"}
                  </li>
                  <li>Designed for everyday reliability</li>
                  <li>Clean, quiet energy</li>
                </ul>
                <Quantity value={quantity} onChange={setQuantity} />
                <Button
                  variant="pill"
                  size="pill"
                  className="w-full"
                  onClick={() => add(quickProduct.id, quantity)}
                >
                  Add to cart <ShoppingBag />
                </Button>
                <Button asChild variant="link" className="mt-3">
                  <Link
                    to="/products/$id"
                    params={{ id: quickProduct.id }}
                    onClick={() => setQuickProduct(null)}
                  >
                    View full details <ArrowRight />
                  </Link>
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
      <Sheet open={cartOpen} onOpenChange={setCartOpen}>
        <SheetContent className="w-full sm:max-w-md overflow-y-auto">
          <SheetTitle>Your cart ({cart.reduce((n, i) => n + i.quantity, 0)})</SheetTitle>
          <SheetDescription>Your next adventure starts here.</SheetDescription>
          {cart.length === 0 ? (
            <div className="empty-state">
              <ShoppingBag className="mx-auto mb-4 size-10 text-muted-foreground" />
              <h3>A little empty, a lot of possibility.</h3>
              <Button asChild variant="pill" size="pill" className="mt-6">
                <Link to="/collections" onClick={() => setCartOpen(false)}>
                  Find your power
                </Link>
              </Button>
            </div>
          ) : (
            <>
              <div className="mt-6 rounded-lg bg-secondary p-4 text-xs">
                <span className="flex gap-2 items-center">
                  <Check className="size-4 text-success" />{" "}
                  {total >= 99
                    ? "Your order qualifies for free shipping."
                    : `${money(99 - total)} away from free shipping.`}
                </span>
                <div className="progress">
                  <div className="progress-fill" />
                </div>
              </div>
              {cart.map((item) => {
                const p = products.find((p) => p.id === item.id);
                if (!p) return null;
                return (
                  <div className="cart-item" key={item.id}>
                    <img src={p.image} alt={p.name} />
                    <div>
                      <h3>{p.name}</h3>
                      <p>{money(p.price)}</p>
                      <div className="flex justify-between items-center">
                        <Quantity
                          value={item.quantity}
                          onChange={(q) =>
                            setCart((items) =>
                              items.map((i) => (i.id === item.id ? { ...i, quantity: q } : i)),
                            )
                          }
                        />
                        <Button
                          variant="icon"
                          size="tool"
                          aria-label={`Remove ${p.name}`}
                          onClick={() => setCart((items) => items.filter((i) => i.id !== item.id))}
                        >
                          <Trash2 />
                        </Button>
                      </div>
                    </div>
                  </div>
                );
              })}
              <div className="cart-total">
                <b>Subtotal</b>
                <b>{money(total)}</b>
              </div>
              <p className="text-xs text-muted-foreground mt-2">
                Shipping and taxes calculated at checkout.
              </p>
              <Button
                variant="pill"
                size="pill"
                className="mt-5 w-full"
                onClick={() => setCheckout(true)}
              >
                Checkout <ArrowRight />
              </Button>
              {checkout && (
                <p role="status" className="text-sm mt-4 rounded-lg bg-secondary p-4">
                  This is a store preview. Orders and payments are not enabled yet.
                </p>
              )}
              <div className="flex justify-center gap-2 text-xs text-muted-foreground mt-5">
                <ShieldCheck className="size-4" /> Secure shopping. Peace of mind.
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>
    </StoreContext.Provider>
  );
}
export function Quantity({ value, onChange }: { value: number; onChange: (n: number) => void }) {
  return (
    <div className="quantity">
      <Button
        variant="icon"
        size="tool"
        aria-label="Decrease quantity"
        disabled={value <= 1}
        onClick={() => onChange(Math.max(1, value - 1))}
      >
        <Minus />
      </Button>
      <span aria-live="polite">{value}</span>
      <Button
        variant="icon"
        size="tool"
        aria-label="Increase quantity"
        onClick={() => onChange(value + 1)}
      >
        <Plus />
      </Button>
    </div>
  );
}
export function Rating({ product }: { product: Product }) {
  return (
    <div className="rating">
      <span className="stars" aria-label="5 stars">
        ★★★★★
      </span>
      <span>
        {product.rating} ({product.reviews})
      </span>
    </div>
  );
}
export function ProductCard({ product }: { product: Product }) {
  const { add, quick } = useStore();
  return (
    <article className="product-card">
      <div className="product-image">
        <Link to="/products/$id" params={{ id: product.id }}>
          <img
            src={product.image}
            alt={`${product.name} power solution`}
            loading="lazy"
            width="620"
            height="620"
          />
        </Link>
        {product.badge && (
          <span
            className={`product-badge ${product.badge === "HOT" ? "hot" : product.badge !== "NEW" ? "sale-badge" : ""}`}
          >
            {product.badge}
          </span>
        )}
        <Button variant="inverse" size="sm" className="quick-button" onClick={() => quick(product)}>
          Quick view <Plus />
        </Button>
      </div>
      <div className="product-info">
        <Link to="/products/$id" params={{ id: product.id }}>
          <h3>{product.name}</h3>
        </Link>
        <p className="product-spec">
          {product.watts.toLocaleString()}W{" "}
          {product.wh ? ` · ${product.wh.toLocaleString()}Wh` : " · Foldable solar charging"}
        </p>
        <Rating product={product} />
        <div className="price">
          <b>{money(product.price)}</b>
          <del>{money(product.oldPrice)}</del>
        </div>
        <Button variant="pillOutline" onClick={() => add(product.id)}>
          Add to cart <Plus />
        </Button>
      </div>
    </article>
  );
}
export function Header() {
  const { cart, openCart } = useStore();
  const [mega, setMega] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [search, setSearch] = useState(false);
  const [query, setQuery] = useState("");
  const [account, setAccount] = useState(false);
  const [region, setRegion] = useState(false);
  const links = [
    { label: "New arrival", category: "New", badge: "NEW" },
    { label: "Winter sale", category: "Sale", badge: "HOT" },
    { label: "Home power", category: "Home", badge: "" },
  ];
  return (
    <>
      <div className="announcement">
        Meet the new Home 4K. More power. More peace of mind.
        <Link to="/products/$id" params={{ id: "home-4k" }}>
          Shop now →
        </Link>
      </div>
      <header className="header" onMouseLeave={() => setMega(false)}>
        <div className="store-container header-inner">
          <div className="flex items-center gap-2">
            <Button
              variant="icon"
              size="tool"
              className="hidden max-[800px]:inline-flex"
              aria-label="Open menu"
              onClick={() => setMobile(true)}
            >
              <Menu />
            </Button>
            <Link to="/" className="logo" aria-label={`${brand} home`}>
              <Zap strokeWidth={2.5} />
              {brand}
            </Link>
          </div>
          <nav className="desktop-nav" aria-label="Main navigation">
            <div className="nav-item" onMouseEnter={() => setMega(true)}>
              <Button variant="ghost" size="sm" onClick={() => setMega(!mega)} aria-expanded={mega}>
                Products <ChevronDown className="size-3" />
              </Button>
            </div>
            {links.map((l) => (
              <Link
                key={l.label}
                to="/collections"
                search={{ category: l.category }}
                className="nav-item"
                onMouseEnter={() => setMega(false)}
              >
                {l.badge && (
                  <span className={`mini-badge ${l.badge === "HOT" ? "hot" : ""}`}>{l.badge}</span>
                )}
                {l.label}
              </Link>
            ))}
            <Link to="/scenarios" onMouseEnter={() => setMega(false)}>
              Scenarios
            </Link>
            <Link to="/guides" onMouseEnter={() => setMega(false)}>
              Explore
            </Link>
            <Link to="/support" onMouseEnter={() => setMega(false)}>
              Services
            </Link>
          </nav>
          <div className="header-tools">
            <Button
              variant="icon"
              size="tool"
              aria-label="Search products"
              title="Search"
              onClick={() => setSearch(true)}
            >
              <Search />
            </Button>
            <Button
              variant="icon"
              size="tool"
              className="account max-[800px]:hidden"
              aria-label="Your account"
              title="Account"
              onClick={() => setAccount(true)}
            >
              <UserRound />
            </Button>
            <Button variant="ghost" className="region max-[1100px]:hidden" onClick={() => setRegion(true)}>
              US $ <ChevronDown className="size-3" />
            </Button>
            <Button
              variant="icon"
              size="tool"
              className="relative"
              aria-label="Open cart"
              title="Cart"
              onClick={openCart}
            >
              <ShoppingBag />
              <span className="cart-count">{cart.reduce((n, i) => n + i.quantity, 0)}</span>
            </Button>
          </div>
        </div>
        {mega && (
          <div className="mega-menu">
            <div className="store-container mega-grid">
              {["Portable", "Home", "Solar", "Chargers"].map((cat) => {
                const p = products.find((p) => p.category === cat);
                return (
                  <Link
                    to="/collections"
                    search={{ category: cat }}
                    key={cat}
                    onClick={() => setMega(false)}
                  >
                    <h3 className="text-base mb-3">
                      {cat === "Home"
                        ? "Home backup"
                        : cat === "Solar"
                          ? "Solar panels"
                          : cat === "Chargers"
                            ? "Accessories"
                            : "Portable power"}
                    </h3>
                    {p && <img src={p.image} alt={p.name} />}
                    <p className="mt-3">
                      {p?.name} · {p?.watts}W
                    </p>
                    <span className="text-primary text-xs flex gap-2 mt-2">
                      Shop collection <ArrowRight className="size-3" />
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </header>
      <Sheet open={mobile} onOpenChange={setMobile}>
        <SheetContent side="left" className="w-full">
          <SheetTitle>{brand}</SheetTitle>
          <SheetDescription>Find your kind of power.</SheetDescription>
          <nav className="mt-8 flex flex-col gap-6">
            <details>
              <summary className="font-semibold">Products</summary>
              <div className="flex flex-col gap-4 p-4">
                {["Portable", "Home", "Solar", "Chargers"].map((cat) => (
                  <Link
                    to="/collections"
                    search={{ category: cat }}
                    key={cat}
                    onClick={() => setMobile(false)}
                  >
                    {cat}
                  </Link>
                ))}
              </div>
            </details>
            {links.map((l) => (
              <Link
                key={l.label}
                to="/collections"
                search={{ category: l.category }}
                onClick={() => setMobile(false)}
              >
                {l.label}
              </Link>
            ))}
            <Link to="/scenarios" onClick={() => setMobile(false)}>
              Scenarios
            </Link>
            <Link to="/guides" onClick={() => setMobile(false)}>
              Explore
            </Link>
            <Link to="/support" onClick={() => setMobile(false)}>
              Services
            </Link>
          </nav>
        </SheetContent>
      </Sheet>
      <Dialog open={search} onOpenChange={setSearch}>
        <DialogContent>
          <DialogTitle>Find your power</DialogTitle>
          <DialogDescription>Search the collection by product or category.</DialogDescription>
          <input
            className="field"
            type="search"
            aria-label="Search the collection"
            placeholder="Search power stations, solar panels…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <div className="max-h-80 overflow-auto">
            {products
              .filter((p) => `${p.name} ${p.category}`.toLowerCase().includes(query.toLowerCase()))
              .map((p) => (
                <Link
                  className="flex gap-4 items-center py-3 border-b border-border"
                  key={p.id}
                  to="/products/$id"
                  params={{ id: p.id }}
                  onClick={() => setSearch(false)}
                >
                  <img className="size-14 rounded-md" src={p.image} alt={p.name} />
                  <span className="flex-1">{p.name}</span>
                  <b>{money(p.price)}</b>
                </Link>
              ))}
            {!products.some((p) =>
              `${p.name} ${p.category}`.toLowerCase().includes(query.toLowerCase()),
            ) && <p className="p-5 text-muted-foreground">No matching products.</p>}
          </div>
        </DialogContent>
      </Dialog>
      <Dialog open={account} onOpenChange={setAccount}>
        <DialogContent>
          <DialogTitle>A little more connected.</DialogTitle>
          <DialogDescription>
            Customer accounts will be available when this store begins accepting orders.
          </DialogDescription>
          <Button asChild variant="pill" size="pill">
            <Link to="/support" onClick={() => setAccount(false)}>
              Visit support <ArrowRight />
            </Link>
          </Button>
        </DialogContent>
      </Dialog>
      <Dialog open={region} onOpenChange={setRegion}>
        <DialogContent>
          <DialogTitle>Region & currency</DialogTitle>
          <DialogDescription>This storefront currently displays US prices.</DialogDescription>
          <label className="text-sm">
            Region
            <select className="field mt-2" defaultValue="US">
              <option value="US">United States · USD $</option>
            </select>
          </label>
          <Button variant="pill" size="pill" onClick={() => setRegion(false)}>
            Confirm
          </Button>
        </DialogContent>
      </Dialog>
    </>
  );
}
export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [chat, setChat] = useState(false);
  const [cookie, setCookie] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    setCookie(!sessionStorage.getItem("volterra-cookie"));
    const fn = () => setScrolled(window.scrollY > 600);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);
  const consent = () => {
    sessionStorage.setItem("volterra-cookie", "decided");
    setCookie(false);
  };
  return (
    <>
      <footer className="footer">
        <div className="store-container">
          <div className="newsletter">
            <div>
              <h2>A brighter inbox. A better first price.</h2>
              <p>Sign up for 5% off your first order. Fresh energy, delivered.</p>
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSubscribed(true);
              }}
            >
              <input
                type="email"
                aria-label="Your email address"
                placeholder="Your email address"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <Button variant="pill" size="pill" type="submit">
                {subscribed ? "Thank you!" : "Subscribe"} <ArrowRight />
              </Button>
            </form>
          </div>
          {subscribed && (
            <p role="status" className="text-xs mt-3">
              Thanks for your interest. Newsletter delivery is not connected in this preview.
            </p>
          )}
          <div className="footer-links">
            {[
              {
                title: "Products",
                links: ["Portable power", "Home backup", "Solar panels", "Accessories"],
              },
              { title: "Membership", links: ["Member benefits", "Rewards", "Refer a friend"] },
              {
                title: "Explore",
                links: ["Our story", "Power solutions", "Journal", "Clean energy"],
              },
              {
                title: "Services",
                links: ["Warranty", "Shipping", "Returns", "Product registration"],
              },
              { title: "Support", links: ["Contact us", "FAQs", "User manuals", "Order support"] },
              { title: "Join us", links: ["Partnerships", "Affiliates", "Careers", "Community"] },
            ].map((col, i) => (
              <div key={col.title}>
                <h3>{col.title}</h3>
                {col.links.map((name, j) =>
                  i === 0 ? (
                    <Link
                      to="/collections"
                      search={{ category: ["Portable", "Home", "Solar", "Chargers"][j] ?? "All" }}
                      key={name}
                    >
                      {name}
                    </Link>
                  ) : i === 2 ? (
                    <Link to="/guides" key={name}>
                      {name}
                    </Link>
                  ) : (
                    <Link to="/support" key={name}>
                      {name}
                    </Link>
                  ),
                )}
              </div>
            ))}
          </div>
          <div className="flex justify-between flex-wrap gap-8 pb-7">
            <div>
              <Link to="/" className="logo">
                <Zap />
                {brand}
              </Link>
              <p className="text-xs opacity-60 mt-3">Good energy. Wherever life goes.</p>
              <div className="socials">
                {[Facebook, Instagram, Youtube, Linkedin].map((Icon, i) => (
                  <a
                    key={i}
                    href={
                      [
                        "https://facebook.com",
                        "https://instagram.com",
                        "https://youtube.com",
                        "https://linkedin.com",
                      ][i]
                    }
                    target="_blank"
                    rel="noreferrer"
                    aria-label={["Facebook", "Instagram", "YouTube", "LinkedIn"][i]}
                  >
                    <Icon />
                  </a>
                ))}
                <a href="https://x.com" target="_blank" rel="noreferrer" aria-label="X">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18.9 2h3.2l-7 8L23 22h-6.4l-5-7.6L5 22H1.8l8.3-9.5L1 2h6.6l4.5 6.8L18.9 2zM17.5 20h1.8L6.5 4H4.6z" />
                  </svg>
                </a>
                <a href="https://tiktok.com" target="_blank" rel="noreferrer" aria-label="TikTok">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M16 2c.2 3 1.8 4.7 5 5v4c-2 0-3.8-.6-5-1.5V17a7 7 0 1 1-7-7v4a3 3 0 1 0 3 3V2z" />
                  </svg>
                </a>
              </div>
            </div>
            <div>
              <h3 className="text-xs mb-3">Here for your next chapter.</h3>
              <Link to="/support" className="text-xs opacity-60">
                Contact our energy team →
              </Link>
              <div className="payment-row">
                {[
                  "VISA",
                  "Mastercard",
                  "AMEX",
                  "PayPal",
                  "Apple Pay",
                  "Google Pay",
                  "Klarna",
                  "Affirm",
                ].map((p) => (
                  <span key={p}>{p}</span>
                ))}
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <span>
              © {new Date().getFullYear()} {brand}. All rights reserved.
            </span>
            <div className="flex gap-5">
              <Link to="/legal" search={{ section: "privacy" }}>
                Privacy policy
              </Link>
              <Link to="/legal" search={{ section: "terms" }}>
                Terms of service
              </Link>
              <span className="flex items-center gap-1">
                <Globe className="size-3" /> United States · USD $
              </span>
            </div>
          </div>
        </div>
      </footer>
      <div className="floating-tools">
        {scrolled && (
          <Button
            variant="inverse"
            size="tool"
            aria-label="Back to top"
            title="Back to top"
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
                  ? "instant"
                  : "smooth",
              })
            }
          >
            <ArrowUp />
          </Button>
        )}
        <Button
          variant="pill"
          size="tool"
          title="Chat with us"
          aria-label="Open chat"
          onClick={() => setChat(true)}
        >
          <MessageCircle />
        </Button>
      </div>
      {cookie && (
        <div className="cookie">
          <p>
            We use essential browser storage to remember your preferences during this visit. No
            advertising cookies are used.
          </p>
          <div className="cookie-actions">
            <Button variant="pill" onClick={consent}>
              Accept
            </Button>
            <Button variant="pillOutline" onClick={consent}>
              Essential only
            </Button>
          </div>
        </div>
      )}
      <Dialog open={chat} onOpenChange={setChat}>
        <DialogContent>
          <DialogTitle>Good energy starts with a conversation.</DialogTitle>
          <DialogDescription>
            Our live chat is not connected yet. Browse answers to common questions in the meantime.
          </DialogDescription>
          <Button asChild variant="pill" size="pill">
            <Link to="/support" onClick={() => setChat(false)}>
              Visit help center <ArrowRight />
            </Link>
          </Button>
        </DialogContent>
      </Dialog>
    </>
  );
}
