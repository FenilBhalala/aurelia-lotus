import { Sparkles, Leaf, FlaskConical, Compass, ArrowUpRight } from "lucide-react";

const PILLARS = [
  {
    icon: Leaf,
    title: "Wild & Harvested Petals",
    detail:
      "Sourced at peak bloom—from tropical frangipani and night-blooming jasmine to Provence lavender and Comoros ylang-ylang.",
  },
  {
    icon: FlaskConical,
    title: "Slow Extrait Craft",
    detail:
      "Formulated at high extrait concentrations and rested in small batches so top, heart, and base notes unfold smoothly.",
  },
  {
    icon: Compass,
    title: "Tactile Maison Ritual",
    detail:
      "Heavy glass, natural wood accents, and raw mineral warmth designed to feel grounded from first spray to dry-down.",
  },
];

function AboutSection() {
  return (
    <section
      id="about"
      className="relative w-full bg-[#070406] px-4 py-14 text-white sm:px-8 lg:px-14"
    >
      {/* Subtle top divider */}
      <div className="mx-auto mb-10 h-[1px] max-w-[1140px] bg-gradient-to-r from-transparent via-[#E5C46B]/30 to-transparent" />

      {/* Warm terracotta/gold ambient glow */}
      <div className="pointer-events-none absolute left-1/4 top-1/2 h-[280px] w-[280px] -translate-y-1/2 rounded-full bg-[#C68B6B]/15 blur-[100px]" />

      <div className="relative z-10 mx-auto grid max-w-[1140px] grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
        {/* LEFT: EDITORIAL VISUAL FROM ATTACHED PHOTO */}
        <div className="lg:col-span-5">
          <div className="group relative mx-auto max-w-[420px] overflow-hidden rounded-2xl border border-white/15 bg-[#12090C] shadow-[0_20px_55px_rgba(0,0,0,0.8)] lg:max-w-none">
            <img
              src="./images/side perfume bottle photo.png"
              alt="Smoked glass perfume bottle with a natural wood cap resting on a stone slab with dried twigs and sand against a warm terracotta wall"
              className="aspect-square w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />

            {/* Subtle bottom caption bar */}
            <div className="flex items-center justify-between border-t border-white/10 bg-black/65 px-4 py-2.5 text-[9px] uppercase tracking-[0.2em] text-white/75 backdrop-blur-md">
              <span>MAISON LOTUS · ATELIER NOTE</span>
              <span className="text-[#E5C46B]">STONE · TIMBER · EXTRAIT</span>
            </div>
          </div>
        </div>

        {/* RIGHT: BRAND STORY & PILLARS */}
        <div className="lg:col-span-7">
          <p className="flex items-center gap-1.5 text-[10px] font-medium tracking-[0.26em] text-[#E5C46B]">
            <Sparkles size={11} /> ABOUT AURELIA LOTUS
          </p>

          <h2 className="mt-2.5 font-display text-2xl leading-[1.1] tracking-wide text-white sm:text-3xl lg:text-4xl">
            Rooted in Botanicals, Shaped by Stillness
          </h2>

          <p className="mt-3.5 text-xs leading-5 text-white/75 sm:text-[13px]">
            Aurelia Lotus began with a simple conviction: fine fragrance should
            feel unhurried, honest, and alive on skin. Drawing inspiration from
            sun-warmed stone, weathered timber, and rare floral harvests, each
            composition balances luminous top notes with rich, lingering depths.
          </p>

          <p className="mt-2.5 text-xs leading-5 text-white/65">
            Rather than chasing fleeting trends, we treat every flacon as a
            quiet daily ritual—pairing transparent extraction storytelling with
            high-concentration extraits crafted for lasting presence.
          </p>

          {/* THREE HOUSE PILLARS */}
          <div className="mt-5 space-y-2.5">
            {PILLARS.map(({ icon: Icon, title, detail }) => (
              <div
                key={title}
                className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-3 backdrop-blur-md transition-colors duration-300 hover:border-[#E5C46B]/35"
              >
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#E5C46B]/30 bg-[#E5C46B]/10 text-[#E5C46B]">
                  <Icon size={14} />
                </div>
                <div>
                  <h3 className="font-display text-base tracking-wide text-white">
                    {title}
                  </h3>
                  <p className="mt-0.5 text-[11px] leading-4 text-white/65">
                    {detail}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* CTA TO COLLECTION */}
          <div className="mt-5">
            <a
              href="#collections"
              className="group inline-flex items-center gap-2 rounded-full bg-[#E5C46B] px-5 py-2.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#28000A] transition-all duration-300 hover:scale-[1.02] hover:bg-[#f1d47e]"
            >
              Explore the Collection
              <ArrowUpRight
                size={13}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;