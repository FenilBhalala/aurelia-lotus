import { useEffect, useRef, useState } from "react";
import { Sparkles, Droplets, FlaskConical, Award } from "lucide-react";

const clamp = (val, min = 0, max = 1) => Math.min(max, Math.max(min, val));
const range = (p, start, end) => clamp((p - start) / (end - start));

function ExtractionScroll({ activeSlide, heroFlowerRef }) {
  const containerRef = useRef(null);
  const funnelBowlRef = useRef(null);

  const [progress, setProgress] = useState(0);
  const [startOffset, setStartOffset] = useState({ x: 0, y: -240 });

  // Measure Hero flower center relative to the upper funnel bowl so it stops cleanly inside the funnel
  useEffect(() => {
    const measurePositions = () => {
      if (!heroFlowerRef?.current || !funnelBowlRef.current) return;

      const flowerRect = heroFlowerRef.current.getBoundingClientRect();
      const bowlRect = funnelBowlRef.current.getBoundingClientRect();

      setStartOffset({
        x:
          flowerRect.left +
          flowerRect.width / 2 -
          (bowlRect.left + bowlRect.width / 2),
        y:
          flowerRect.top +
          flowerRect.height / 2 -
          (bowlRect.top + bowlRect.height / 2),
      });
    };

    measurePositions();
    window.addEventListener("resize", measurePositions);
    return () => window.removeEventListener("resize", measurePositions);
  }, [heroFlowerRef, activeSlide?.id]);

  useEffect(() => {
    let rafId = null;

    const handleScroll = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        if (!containerRef.current) return;
        const rect = containerRef.current.getBoundingClientRect();
        const totalScrollable = rect.height - window.innerHeight;
        if (totalScrollable > 0) {
          setProgress(clamp(-rect.top / totalScrollable, 0, 1));
        }
        rafId = null;
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  // --- STRICT SEQUENTIAL PHASES ---
  // 1. Flower curves from Hero position & stops inside the upper funnel (never reaching bottom of tube)
  const flowerP = range(progress, 0.0, 0.32);
  const easedFlower = flowerP * flowerP * (3 - 2 * flowerP);
  const flowerX =
    startOffset.x * (1 - easedFlower) + Math.sin(flowerP * Math.PI) * 36;
  const flowerY = startOffset.y * (1 - easedFlower);
  const flowerScale = 1 - easedFlower * 0.62;
  const flowerRotate = easedFlower * 28;
  const flowerOpacity = progress < 0.29 ? 1 : 1 - range(progress, 0.29, 0.36);

  // 2. After flower settles in the funnel, liquid travels down the tube & exits the bottom
  const tubeLiquidP = range(progress, 0.32, 0.52);
  const streamOutP = range(progress, 0.48, 0.68);
  const streamFadeOut = 1 - range(progress, 0.88, 0.97);

  // 3. Perfume coming out from the bottom of the tube fills the glass bottle
  const bottleFillP = range(progress, 0.60, 0.95);
  const fillPercent = Math.round(bottleFillP * 82);

  // --- ALTERNATING LEFT & RIGHT PROCESS / QUALITY CALLOUTS ---
  const leftProcess1 =
    range(progress, 0.08, 0.18) * (1 - range(progress, 0.30, 0.38));
  const rightProcess2 =
    range(progress, 0.36, 0.46) * (1 - range(progress, 0.58, 0.66));
  const leftQuality3 = range(progress, 0.64, 0.82);

  return (
    <section
      id="extraction-ritual"
      ref={containerRef}
      className="relative h-[350vh] w-full text-white"
      style={{
        background: `linear-gradient(180deg, ${activeSlide.deepBg} 0%, #090507 35%, #070406 100%)`,
      }}
    >
      {/* STICKY VIEWPORT STAGE — Padded below fixed Navbar */}
      <div className="sticky top-0 flex h-screen w-full flex-col items-center justify-center overflow-hidden px-4 pt-24 pb-6">
        {/* SINGLE CENTER AXIS THREAD */}
        <div
          className="pointer-events-none absolute top-0 left-1/2 h-full w-[1px] -translate-x-1/2 opacity-20"
          style={{
            background: `linear-gradient(180deg, transparent, ${activeSlide.liquidColor}, transparent)`,
          }}
        />

        {/* AMBIENT GLOW BEHIND CENTER COLUMN */}
        <div
          className="pointer-events-none absolute left-1/2 top-1/2 h-[460px] w-[460px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[130px] transition-colors duration-700"
          style={{ backgroundColor: activeSlide.liquidGlow, opacity: 0.24 }}
        />

        {/* SECTION TITLE / STEP BADGE — Positioned well clear of the Navbar */}
        <div className="pointer-events-none absolute top-28 left-1/2 z-30 flex -translate-x-1/2 items-center gap-2.5 whitespace-nowrap rounded-full border border-white/15 bg-black/65 px-4 py-1.5 text-[10px] tracking-[0.28em] text-white/90 shadow-lg backdrop-blur-md">
          <Droplets size={13} className="text-[#E5C46B]" />
          <span>
            {progress < 0.33
              ? "01 · FLOWER TO FUNNEL"
              : progress < 0.64
              ? "02 · ESSENCE FROM TUBE"
              : "03 · FILLING THE BOTTLE"}
          </span>
        </div>

        {/* CENTRAL ALIGNED RIG */}
        <div className="relative mt-8 flex h-full max-h-[680px] w-full max-w-[1220px] flex-col items-center justify-center">
          {/* 1. FLOWER STARTING FROM HERO POSITION & STOPPING IN FUNNEL BOWL */}
          <div
            style={{
              transform: `translate(calc(-50% + ${flowerX}px), ${flowerY}px) scale(${flowerScale}) rotate(${flowerRotate}deg)`,
              opacity: flowerOpacity,
            }}
            className="pointer-events-none absolute left-1/2 top-[16%] z-30 h-[310px] w-[310px] origin-center will-change-transform sm:h-[350px] sm:w-[350px]"
          >
            <img
              src={activeSlide.image}
              alt={activeSlide.name}
              className="h-full w-full object-contain drop-shadow-[0_22px_36px_rgba(0,0,0,0.75)]"
            />
          </div>

          {/* CENTER COLUMN: BIGGER FUNNEL & TUBE -> LIQUID STREAM -> GLASS BOTTLE */}
          <div className="relative z-20 flex flex-col items-center">
            {/* BIGGER FUNNEL & TUBE */}
            <div className="relative h-[300px] w-[300px] sm:h-[340px] sm:w-[340px]">
              {/* Stop target inside the upper funnel bowl (well above the tube bottom) */}
              <div
                ref={funnelBowlRef}
                className="pointer-events-none absolute top-[22%] left-1/2 h-3 w-3 -translate-x-1/2"
              />

              <img
                src="images/funnel-tube.png"
                alt="Botanical extraction funnel and tube"
                className="relative z-10 h-full w-full object-contain mix-blend-screen brightness-125 contrast-125"
              />

              {/* LIQUID FLOWING INSIDE THE TUBE */}
              <div
                className="pointer-events-none absolute left-1/2 top-[53%] z-20 w-[18px] -translate-x-1/2 overflow-hidden rounded-b-full sm:w-[20px]"
                style={{ height: "42%" }}
              >
                <div
                  className="w-full rounded-b-full transition-colors duration-500"
                  style={{
                    height: `${tubeLiquidP * 100}%`,
                    background: `linear-gradient(180deg, rgba(255,255,255,0.75), ${activeSlide.liquidColor})`,
                    boxShadow: `0 0 16px ${activeSlide.liquidGlow}`,
                  }}
                />
              </div>
            </div>

            {/* PERFUME STREAM COMING OUT FROM THE BOTTOM OF THE TUBE INTO THE BOTTLE */}
            <div className="relative -mt-1 flex h-[64px] w-[24px] flex-col items-center overflow-visible">
              <div
                className="w-[4px] rounded-full transition-colors duration-500"
                style={{
                  height: `${streamOutP * 66}px`,
                  opacity: streamFadeOut,
                  background: `linear-gradient(180deg, ${activeSlide.liquidColor}, #FFF4C8, ${activeSlide.liquidColor})`,
                  boxShadow: `0 0 14px ${activeSlide.liquidGlow}`,
                }}
              />
              {streamOutP > 0.15 && streamFadeOut > 0.2 && (
                <span
                  className="absolute h-2.5 w-2 -translate-y-0.5 animate-bounce rounded-full"
                  style={{
                    top: `${Math.min(streamOutP * 54, 52)}px`,
                    backgroundColor: activeSlide.liquidColor,
                    boxShadow: `0 0 10px ${activeSlide.liquidGlow}`,
                  }}
                />
              )}
            </div>

            {/* LUXURY GLASS PERFUME BOTTLE ALIGNED DIRECTLY UNDER THE TUBE */}
            <div className="relative -mt-1 flex flex-col items-center">
              <div className="h-6 w-8 rounded-t-md border border-[#E5C46B]/70 bg-gradient-to-r from-[#8C6D1F] via-[#F3D98B] to-[#8C6D1F] shadow-md" />
              <div className="h-3 w-5 border-x border-[#E5C46B]/60 bg-gradient-to-r from-[#6E5314] via-[#E5C46B] to-[#6E5314]" />

              <div className="relative h-[165px] w-[124px] overflow-hidden rounded-2xl border border-white/30 bg-white/[0.04] shadow-[0_25px_60px_rgba(0,0,0,0.75),inset_0_0_24px_rgba(255,255,255,0.12)] backdrop-blur-md sm:h-[180px] sm:w-[136px]">
                <div className="pointer-events-none absolute top-2 left-2.5 z-20 h-[88%] w-2.5 rounded-full bg-gradient-to-b from-white/40 via-white/10 to-transparent" />
                <div className="pointer-events-none absolute top-0 left-1/2 z-10 h-[88%] w-[1.5px] -translate-x-1/2 bg-white/30" />

                <div
                  className="absolute bottom-0 left-0 z-10 w-full transition-[height] duration-150 ease-out"
                  style={{
                    height: `${fillPercent}%`,
                    background: `linear-gradient(180deg, ${activeSlide.liquidColor}CC 0%, ${activeSlide.liquidColor} 100%)`,
                    boxShadow: `0 -6px 24px ${activeSlide.liquidGlow}`,
                  }}
                >
                  <div className="h-[3px] w-full bg-white/60 blur-[0.5px]" />
                </div>

                <div className="relative z-20 mx-auto mt-8 flex w-[76%] flex-col items-center border border-[#E5C46B]/50 bg-[#12070A]/75 px-2 py-2.5 text-center backdrop-blur-md">
                  <span className="text-[7px] tracking-[0.28em] text-[#E5C46B]">
                    AURELIA LOTUS
                  </span>
                  <span className="mt-1 font-display text-sm tracking-wider text-white">
                    {activeSlide.name}
                  </span>
                  <span className="mt-1 text-[7px] tracking-[0.2em] text-white/60">
                    EXTRAIT PUR
                  </span>
                </div>
              </div>

              <div className="h-3 w-[120px] rounded-b-xl border-x border-b border-white/25 bg-white/10 backdrop-blur-md sm:w-[132px]" />
            </div>
          </div>

          {/* DETAIL 1 — LEFT PATH (Processing Method: Cold Enfleurage) */}
          <div
            style={{
              opacity: leftProcess1,
              transform: `translateX(${(1 - leftProcess1) * -48}px)`,
            }}
            className="pointer-events-none absolute left-6 top-[24%] hidden max-w-[285px] rounded-2xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-md md:block lg:left-10"
          >
            <p className="flex items-center gap-2 text-[10px] tracking-[0.26em] text-[#E5C46B]">
              <Sparkles size={12} /> PROCESS 01 · COLD ENFLEURAGE
            </p>
            <h3 className="mt-2 font-display text-2xl text-white">
              Zero-Heat Petal Capture
            </h3>
            <p className="mt-2 text-xs leading-6 text-white/70">
              Hand-picked{" "}
              <span className="text-white">{activeSlide.name}</span> blossoms
              settle in the upper funnel unheated, keeping delicate volatile
              aroma notes intact.
            </p>
          </div>

          {/* DETAIL 2 — RIGHT PATH (Processing Method: Gravity Tube Extraction) */}
          <div
            style={{
              opacity: rightProcess2,
              transform: `translateX(${(1 - rightProcess2) * 48}px)`,
            }}
            className="pointer-events-none absolute right-6 top-[45%] hidden max-w-[285px] rounded-2xl border border-white/10 bg-white/[0.03] p-5 text-right backdrop-blur-md md:block lg:right-10"
          >
            <p className="flex items-center justify-end gap-2 text-[10px] tracking-[0.26em] text-[#E5C46B]">
              PROCESS 02 · TUBE DISTILLATION <FlaskConical size={12} />
            </p>
            <h3 className="mt-2 font-display text-2xl text-white">
              Pure Tube Release
            </h3>
            <p className="mt-2 text-xs leading-6 text-white/70">
              Botanical essence flows down the glass tube and emerges cleanly
              from the bottom tip—free from synthetic solvents or harsh dyes.
            </p>
          </div>

          {/* DETAIL 3 — LEFT PATH (Perfume Quality & Longevity) */}
          <div
            style={{
              opacity: leftQuality3,
              transform: `translateX(${(1 - leftQuality3) * -48}px)`,
            }}
            className="pointer-events-none absolute left-6 bottom-8 hidden max-w-[295px] rounded-3xl border border-white/15 bg-white/[0.04] p-6 backdrop-blur-xl md:block lg:left-10"
          >
            <p className="flex items-center gap-2 text-[10px] tracking-[0.26em] text-[#E5C46B]">
              <Award size={13} /> QUALITY 03 · 32% EXTRAIT
            </p>

            <h4 className="mt-2 font-display text-2xl text-white">
              90-Day Maceration
            </h4>

            <p className="mt-2.5 text-xs leading-6 text-white/75">
              Slow-matured in small dark-glass batches so top, heart, and base
              accords blend harmoniously with{" "}
              <span className="text-white">12+ hour skin longevity</span>.
            </p>

            <div className="mt-4 border-t border-white/15 pt-3">
              <span className="block text-[9px] tracking-[0.24em] text-white/50">
                SIGNATURE NOTES
              </span>
              <span className="mt-1 block text-xs text-[#E5C46B]">
                {activeSlide.notes}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ExtractionScroll;