import { useState } from "react";
import {
  ArrowRight,
  ArrowUp,
  Check,
  MapPin,
  Mail,
  Sparkles,
  ShoppingBag,
} from "lucide-react";

const EXPLORE_LINKS = [
  { label: "Home", href: "#" },
  { label: "Distillation Ritual", href: "#extraction-ritual" },
  { label: "All Perfumes", href: "#collections" },
  { label: "About Maison", href: "#about" },
  { label: "Why Choose Us", href: "#why-choose-us" },
];

const SIGNATURE_SCENTS = [
  { name: "Frangipani · 01", href: "#collections" },
  { name: "Jasmine · 02", href: "#collections" },
  { name: "Lavender · 03", href: "#collections" },
  { name: "Rose · 04", href: "#collections" },
  { name: "Ylang-Ylang · 05", href: "#collections" },
];

function Footer({ cartCount = 0, onOpenCart }) {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative w-full overflow-hidden bg-[#050304] px-4 pt-20 pb-12 text-white sm:px-8 lg:px-14">
      {/* Top Gold Gradient Divider */}
      <div className="mx-auto mb-16 h-[1px] max-w-[1380px] bg-gradient-to-r from-transparent via-[#E5C46B]/40 to-transparent" />

      {/* Subtle Ambient Gold Glow */}
      <div className="pointer-events-none absolute -bottom-28 left-1/2 h-72 w-[540px] -translate-x-1/2 rounded-full bg-[#E5C46B]/10 blur-[130px]" />

      <div className="relative z-10 mx-auto max-w-[1380px]">
        {/* MAIN FOOTER GRID */}
        <div className="grid grid-cols-1 gap-12 border-b border-white/10 pb-14 md:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          {/* COLUMN 1: BRAND IDENTITY */}
          <div className="lg:col-span-4">
            <a href="#" className="inline-block">
              <h2 className="font-display text-2xl tracking-[0.22em] text-white sm:text-3xl">
                AURELIA LOTUS
              </h2>
              <p className="mt-1 text-[10px] tracking-[0.34em] text-[#E5C46B]">
                MAISON LOTUS · PARIS
              </p>
            </a>

            <p className="mt-5 max-w-sm text-xs leading-6 text-white/65">
              High-concentration botanical extraits crafted through unhurried
              cold enfleurage and 90-day dark-glass maceration for enduring,
              skin-warm sillage.
            </p>

            <div className="mt-6 space-y-2.5 text-xs text-white/65">
              <p className="flex items-center gap-2.5">
                <MapPin size={14} className="shrink-0 text-[#E5C46B]" />
                <span>24 Rue Saint-Honoré, 75001 Paris</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail size={14} className="shrink-0 text-[#E5C46B]" />
                <span>concierge@aurelialotus.com</span>
              </p>
            </div>
          </div>

          {/* COLUMN 2: NAVIGATION */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#E5C46B]">
              Maison
            </h3>
            <ul className="mt-5 space-y-3 text-xs text-white/70">
              {EXPLORE_LINKS.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="transition-colors duration-200 hover:text-[#E5C46B]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* COLUMN 3: EXTRAITS */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#E5C46B]">
              Extraits
            </h3>
            <ul className="mt-5 space-y-3 text-xs text-white/70">
              {SIGNATURE_SCENTS.map((scent) => (
                <li key={scent.name}>
                  <a
                    href={scent.href}
                    className="transition-colors duration-200 hover:text-[#E5C46B]"
                  >
                    {scent.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* COLUMN 4: PRIVATE DISPATCH & BAG SHORTCUT */}
          <div className="lg:col-span-4">
            <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.26em] text-[#E5C46B]">
              <Sparkles size={13} /> Private Harvest Notes
            </p>
            <p className="mt-4 text-xs leading-6 text-white/65">
              Receive invitations to small-batch seasonal releases, atelier
              discoveries, and complimentary sample vials.
            </p>

            {subscribed ? (
              <div className="mt-5 flex items-center gap-2.5 rounded-full border border-[#E5C46B]/40 bg-[#E5C46B]/10 px-5 py-3 text-xs text-[#E5C46B]">
                <Check size={15} />
                <span>Welcome to Maison Lotus. Your invitation is confirmed.</span>
              </div>
            ) : (
              <form
                onSubmit={handleSubscribe}
                className="mt-5 flex items-center rounded-full border border-white/20 bg-white/[0.04] p-1.5 backdrop-blur-md focus-within:border-[#E5C46B]"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="w-full min-w-0 bg-transparent px-4 py-2 text-xs text-white outline-none placeholder:text-white/45"
                />
                <button
                  type="submit"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#E5C46B] px-5 py-2.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#28000A] transition-transform hover:scale-[1.02]"
                >
                  Join <ArrowRight size={13} />
                </button>
              </form>
            )}

            {/* Quick Shopping Bag Trigger */}
            {onOpenCart && (
              <button
                type="button"
                onClick={onOpenCart}
                className="mt-5 inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.03] px-5 py-2.5 text-[11px] tracking-[0.18em] text-white/85 transition-colors hover:border-[#E5C46B] hover:text-[#E5C46B]"
              >
                <ShoppingBag size={14} className="text-[#E5C46B]" />
                <span>VIEW FRAGRANCE BAG ({cartCount})</span>
              </button>
            )}
          </div>
        </div>

        {/* BOTTOM BAR */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 text-[11px] tracking-[0.14em] text-white/50 sm:flex-row">
          <p>© {new Date().getFullYear()} AURELIA LOTUS. ALL RIGHTS RESERVED.</p>

          <div className="flex items-center gap-6">
            <a href="#about" className="hover:text-[#E5C46B]">
              Craft & Ingredients
            </a>
            <a href="#collections" className="hover:text-[#E5C46B]">
              Shipping & Returns
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3.5 py-1.5 text-[10px] uppercase tracking-[0.2em] text-white/80 transition-colors hover:border-[#E5C46B] hover:text-[#E5C46B]"
            >
              Top <ArrowUp size={12} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;