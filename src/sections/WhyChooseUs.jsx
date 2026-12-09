import { useState } from "react";
import { Sparkles, Users, Feather, ShieldCheck, Globe } from "lucide-react";

const CORNER_CARDS = [
  {
    id: "top-left",
    icon: Users,
    badge: "01 · WIDE APPEAL",
    title: "All-Gender Versatility",
    description:
      "Balanced botanical compositions crafted to wear naturally across diverse styles, moods, and personalities.",
    positionClass: "lg:top-4 lg:left-4",
  },
  {
    id: "top-right",
    icon: Feather,
    badge: "02 · EVERYDAY COMFORT",
    title: "Effortless Daily Wear",
    description:
      "Refined sillage that feels welcoming up close and comfortable from morning routines through late hours.",
    positionClass: "lg:top-4 lg:right-4 lg:text-right",
  },
  {
    id: "bottom-left",
    icon: ShieldCheck,
    badge: "03 · LASTING QUALITY",
    title: "High-Extrait Longevity",
    description:
      "Rich botanical concentration and smooth dry-downs engineered to hold their character on skin.",
    positionClass: "lg:bottom-4 lg:left-4",
  },
  {
    id: "bottom-right",
    icon: Globe,
    badge: "04 · ANY CLIMATE",
    title: "Season & Space Ready",
    description:
      "Formulated to stay smooth and composed in warm sunlight, air-conditioned rooms, and evening air.",
    positionClass: "lg:bottom-4 lg:right-4 lg:text-right",
  },
];

const LEFT_TRACK_ITEMS = [
  "AURELIA LOTUS",
  "PURE EXTRAIT",
  "BOTANICAL CRAFT",
  "TIMELESS SILLAGE",
];

const RIGHT_TRACK_ITEMS = [
  "CRAFTED FOR ALL",
  "ALL-DAY LONGEVITY",
  "MAISON LOTUS",
  "EVERY SEASON",
];

function WhyChooseUs({ activeSlide }) {
  const [isBottleHovered, setIsBottleHovered] = useState(false);

  const mistColor = activeSlide?.liquidColor || "#E5C46B";
  const mistGlow = activeSlide?.liquidGlow || "rgba(229, 196, 107, 0.45)";

  return (
    <section
      id="why-choose-us"
      className="relative w-full overflow-hidden bg-[#070406] px-4 py-14 text-white sm:px-8 lg:px-14"
    >
      <style>{`
        @keyframes marqueeLeft {
          0% { transform: translate3d(0%, 0, 0); }
          100% { transform: translate3d(-50%, 0, 0); }
        }
        @keyframes marqueeRight {
          0% { transform: translate3d(-50%, 0, 0); }
          100% { transform: translate3d(0%, 0, 0); }
        }
        .animate-marquee-left {
          display: flex;
          width: max-content;
          animation: marqueeLeft 26s linear infinite;
        }
        .animate-marquee-right {
          display: flex;
          width: max-content;
          animation: marqueeRight 26s linear infinite;
        }
      `}</style>

      <div className="mx-auto mb-10 h-[1px] max-w-[1140px] bg-gradient-to-r from-transparent via-[#E5C46B]/30 to-transparent" />

      <div className="mx-auto max-w-[1140px]">
        {/* Section Header */}
        <div className="text-center">
          <p className="inline-flex items-center gap-1.5 text-[10px] font-medium tracking-[0.26em] text-[#E5C46B]">
            <Sparkles size={11} /> WHY CHOOSE US
          </p>
          <h2 className="mt-2 font-display text-2xl tracking-wide text-white sm:text-3xl lg:text-4xl">
            Built for Every Wearer
          </h2>
        </div>

        {/* Main Stage Arena */}
        <div className="relative mt-7 flex min-h-[560px] flex-col items-center justify-center overflow-hidden rounded-2xl border border-white/12 bg-white/[0.02] p-4 backdrop-blur-md lg:min-h-[640px] lg:p-6">
          {/* INFINITE OPPOSITE-DIRECTION MARQUEE TEXT BEHIND THE BOTTLE */}
          <div className="pointer-events-none absolute inset-x-0 top-1/2 z-10 flex -translate-y-1/2 flex-col gap-2 overflow-hidden select-none">
            {/* Line 1: Moves Left Infinitely */}
            <div className="animate-marquee-left">
              {[0, 1].map((dup) => (
                <div key={`left-${dup}`} className="flex shrink-0 items-center">
                  {LEFT_TRACK_ITEMS.map((phrase) => (
                    <span
                      key={`${dup}-${phrase}`}
                      className="mx-4 font-display text-2xl tracking-[0.12em] text-white/15 sm:text-3xl lg:text-4xl"
                    >
                      {phrase} ·
                    </span>
                  ))}
                </div>
              ))}
            </div>

            {/* Line 2: Moves Right Infinitely */}
            <div className="animate-marquee-right">
              {[0, 1].map((dup) => (
                <div key={`right-${dup}`} className="flex shrink-0 items-center">
                  {RIGHT_TRACK_ITEMS.map((phrase) => (
                    <span
                      key={`${dup}-${phrase}`}
                      className="mx-4 font-display text-2xl tracking-[0.12em] text-[#E5C46B]/20 sm:text-3xl lg:text-4xl"
                    >
                      {phrase} ·
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* CENTER COLUMN: BIG BOTTLE + MIST + BIG STAGE CENTERED IN THE SECTION */}
          <div className="relative z-20 mx-auto my-auto flex w-full max-w-[540px] flex-col items-center justify-center">
            {/* Large Hovering Perfume Bottle Centered Over the Text */}
            <div
              onMouseEnter={() => setIsBottleHovered(true)}
              onMouseLeave={() => setIsBottleHovered(false)}
              style={{
                transform: isBottleHovered
                  ? "translateY(2px) rotate(-14deg) scale(1.06)"
                  : "translateY(10px) rotate(-8deg) scale(1)",
              }}
              className="relative z-20 cursor-pointer transition-all duration-500 ease-out"
            >
              <img
                src="./images/Perfume bottle 6.png"
                alt="Hovering perfume bottle"
                className="h-64 w-56 object-contain mix-blend-screen drop-shadow-[0_24px_50px_rgba(0,0,0,0.95)] sm:h-72 sm:w-64 lg:h-[310px] lg:w-[270px]"
              />
            </div>

            {/* Mist + Big Stage Centered Directly Beneath Bottle */}
            <div className="relative z-10 -mt-8 flex w-full max-w-[420px] flex-col items-center xl:max-w-[520px]">
              <div className="pointer-events-none relative z-20 -mb-7 flex h-16 w-72 items-center justify-center sm:w-88">
                <div
                  className="h-14 w-full rounded-full blur-2xl transition-all duration-700"
                  style={{
                    opacity: isBottleHovered ? 0.85 : 0.55,
                    transform: isBottleHovered ? "scale(1.12)" : "scale(1)",
                    background: `radial-gradient(ellipse at center, ${mistColor}AA 0%, ${mistGlow} 55%, transparent 80%)`,
                  }}
                />
              </div>

              <img
                src="./images/Perfume stage.png"
                alt="Display platform stage"
                className="relative z-10 h-44 w-full object-contain mix-blend-screen brightness-110 sm:h-52 lg:h-[230px]"
              />
            </div>
          </div>

          {/* FOUR CORNER BENEFIT BOXES */}
          <div className="relative z-30 mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:static">
            {CORNER_CARDS.map(
              ({ id, icon: Icon, badge, title, description, positionClass }) => (
                <div
                  key={id}
                  className={`rounded-xl border border-white/15 bg-[#0D0609]/90 p-3.5 backdrop-blur-xl transition-all duration-300 hover:border-[#E5C46B]/50 lg:absolute lg:w-[225px] ${positionClass}`}
                >
                  <div
                    className={`flex items-center gap-1.5 text-[9px] tracking-[0.18em] text-[#E5C46B] ${
                      positionClass.includes("lg:text-right")
                        ? "lg:justify-end"
                        : ""
                    }`}
                  >
                    {!positionClass.includes("lg:text-right") && (
                      <Icon size={11} />
                    )}
                    <span>{badge}</span>
                    {positionClass.includes("lg:text-right") && (
                      <Icon size={11} />
                    )}
                  </div>
                  <h3 className="mt-1.5 font-display text-base text-white">
                    {title}
                  </h3>
                  <p className="mt-1 text-[11px] leading-4 text-white/70">
                    {description}
                  </p>
                </div>
              )
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;