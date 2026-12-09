import { useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, ArrowUpRight } from "lucide-react";
import { SLIDES } from "../data/slides";

function Hero({ activeSlide = 0, onSlideChange, heroFlowerRef }) {
  const localFlowerRef = useRef(null);
  const flowerRef = heroFlowerRef || localFlowerRef;

  const safeIndex =
    typeof activeSlide === "number" &&
    activeSlide >= 0 &&
    activeSlide < SLIDES.length
      ? activeSlide
      : 0;
  const currentSlide = SLIDES[safeIndex] || SLIDES[0];

  const changeSlide = (index) => {
    const newIndex = (index + SLIDES.length) % SLIDES.length;
    onSlideChange?.(newIndex);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      changeSlide(safeIndex + 1);
    }, 7000);

    return () => clearInterval(interval);
  }, [safeIndex]);

  return (
    <section
      className="relative flex min-h-screen w-full flex-col items-center justify-between overflow-hidden pt-24 pb-12 text-white transition-all duration-1000"
      style={{
        background: currentSlide?.background,
      }}
    >
      {/* BACKGROUND GLOW */}
      <div className="pointer-events-none absolute left-1/2 top-[40%] h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/5 blur-[120px]" />

      {/* CENTER FLOWER */}
      <div className="relative z-10 mt-2 flex w-full justify-center">
        <img
          ref={flowerRef}
          key={currentSlide.id}
          src={currentSlide.image}
          alt={currentSlide.name}
          className="hero-flower h-[290px] w-[290px] object-contain sm:h-[350px] sm:w-[350px] md:h-[400px] md:w-[400px] lg:h-[430px] lg:w-[430px]"
        />
      </div>

      {/* FLOWER INFORMATION */}
      <div className="relative z-20 -mt-4 w-[90%] max-w-[650px] text-center">
        <p
          key={`subtitle-${currentSlide.id}`}
          className="hero-text mb-3 text-[10px] font-medium tracking-[0.32em] text-[#E5C46B] sm:text-xs"
        >
          {currentSlide.number} / 05 · {currentSlide.subtitle}
        </p>

        <h1
          key={`title-${currentSlide.id}`}
          className="hero-text font-display text-5xl tracking-wide sm:text-6xl md:text-7xl lg:text-8xl"
        >
          {currentSlide.name}
        </h1>

        <p
          key={`description-${currentSlide.id}`}
          className="hero-text mx-auto mt-4 max-w-[480px] text-sm leading-7 text-white/80 sm:text-base"
        >
          {currentSlide.description}
        </p>

        <a
          href="#extraction-ritual"
          className="group mt-7 inline-flex items-center gap-3 rounded-full border border-white/40 bg-white/5 px-8 py-3.5 text-[11px] font-medium tracking-[0.22em] backdrop-blur-sm transition-all duration-300 hover:border-[#E5C46B] hover:bg-[#E5C46B] hover:text-[#28000A]"
        >
          DISTILL FRAGRANCE
          <ArrowUpRight
            size={16}
            className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </a>
      </div>

      {/* PREVIOUS BUTTON */}
      <button
        onClick={() => changeSlide(safeIndex - 1)}
        aria-label="Previous slide"
        className="absolute left-5 top-1/2 z-30 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/20 text-white/90 backdrop-blur-md transition-all duration-300 hover:scale-105 hover:border-[#E5C46B] hover:bg-[#E5C46B] hover:text-[#28000A] md:left-14 lg:left-20"
      >
        <ChevronLeft size={20} strokeWidth={1.8} />
      </button>

      {/* NEXT BUTTON */}
      <button
        onClick={() => changeSlide(safeIndex + 1)}
        aria-label="Next slide"
        className="absolute right-5 top-1/2 z-30 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/20 text-white/90 backdrop-blur-md transition-all duration-300 hover:scale-105 hover:border-[#E5C46B] hover:bg-[#E5C46B] hover:text-[#28000A] md:right-14 lg:right-20"
      >
        <ChevronRight size={20} strokeWidth={1.8} />
      </button>

      {/* BOTTOM SLIDE PROGRESS */}
      <div className="absolute bottom-0 left-0 h-[2px] w-full bg-white/10">
        <div
          className="h-full bg-[#E5C46B] transition-all duration-500"
          style={{
            width: `${((safeIndex + 1) / SLIDES.length) * 100}%`,
          }}
        />
      </div>
    </section>
  );
}

export default Hero;