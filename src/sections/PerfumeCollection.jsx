import { useState } from "react";
import {
  ShoppingBag,
  Eye,
  X,
  Sparkles,
  Check,
  Clock,
  Droplets,
} from "lucide-react";
import { SLIDES } from "../data/slides";
import { PERFUME_CATALOG } from "../data/perfumeCatalog";

function getMergedPerfumes() {
  return PERFUME_CATALOG.map((catalogItem) => {
    const slide =
      SLIDES.find((s) => s.id === catalogItem.slideId) || SLIDES[0];
    const defaultSize =
      catalogItem.sizes.find((s) => s.label === "100 ml") ||
      catalogItem.sizes[0];

    return {
      ...slide,
      ...catalogItem,
      defaultSize,
    };
  });
}

function PerfumeCollection({ onAddToCart }) {
  const perfumes = getMergedPerfumes();

  const [selectedSizes, setSelectedSizes] = useState(() => {
    const initial = {};
    perfumes.forEach((item) => {
      initial[item.catalogId] = item.defaultSize;
    });
    return initial;
  });

  const [modalPerfume, setModalPerfume] = useState(null);
  const [modalSize, setModalSize] = useState(null);
  const [addedKey, setAddedKey] = useState(null);

  const handleSelectCardSize = (catalogId, sizeObj) => {
    setSelectedSizes((prev) => ({
      ...prev,
      [catalogId]: sizeObj,
    }));
  };

  const handleAdd = (perfume, sizeObj) => {
    const chosenSize = sizeObj || selectedSizes[perfume.catalogId] || perfume.defaultSize;
    const cartKey = `${perfume.catalogId}-${chosenSize.label}`;

    onAddToCart?.({
      cartKey,
      id: perfume.catalogId,
      slideId: perfume.slideId,
      name: perfume.name,
      image: perfume.image,
      bottleImage: perfume.bottleImage,
      selectedSize: chosenSize.label,
      unitPrice: chosenSize.price,
    });

    setAddedKey(cartKey);
    setTimeout(() => {
      setAddedKey((prev) => (prev === cartKey ? null : prev));
    }, 1300);
  };

  const openModal = (perfume) => {
    setModalPerfume(perfume);
    setModalSize(selectedSizes[perfume.catalogId] || perfume.defaultSize);
  };

  return (
    <section
      id="collections"
      className="relative w-full bg-[#070406] px-4 py-20 text-white sm:px-8 lg:px-14"
    >
      <div className="mx-auto max-w-[1380px]">
        {/* SECTION HEADER */}
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="flex items-center gap-2 text-[11px] font-medium tracking-[0.32em] text-[#E5C46B]">
              <Sparkles size={13} /> BOTANICAL COLLECTION
            </p>
            <h2 className="mt-2 font-display text-3xl tracking-wide text-white sm:text-4xl lg:text-5xl">
              All Perfumes
            </h2>
          </div>
        </div>

        {/* CARDS GRID */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {perfumes.map((perfume) => {
            const activeSize = selectedSizes[perfume.catalogId] || perfume.defaultSize;
            const currentCartKey = `${perfume.catalogId}-${activeSize.label}`;
            const isAdded = addedKey === currentCartKey;

            return (
              <article
                key={perfume.catalogId}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/12 bg-white/[0.03] p-4 backdrop-blur-xl transition-all duration-500 hover:-translate-y-1 hover:border-[#E5C46B]/45 hover:bg-white/[0.05] hover:shadow-[0_18px_45px_rgba(0,0,0,0.75)]"
              >
                {/* Glow */}
                <div
                  className="pointer-events-none absolute -top-12 left-1/2 h-36 w-36 -translate-x-1/2 rounded-full opacity-20 blur-[60px] transition-opacity duration-500 group-hover:opacity-40"
                  style={{ backgroundColor: perfume.liquidColor }}
                />

                {/* Top Meta */}
                <div className="relative z-10 flex items-center justify-between gap-2 text-[9px] tracking-[0.16em] text-white/60">
                  <span className="truncate">
                    {perfume.number} · {perfume.category.toUpperCase()}
                  </span>
                  <span className="shrink-0">{perfume.concentration}</span>
                </div>

                {/* Bottle + Flower Preview */}
                <div className="relative z-10 my-3.5 flex h-[145px] items-center justify-center">
                  <div
                    className="pointer-events-none absolute h-24 w-24 rounded-full opacity-25 blur-xl transition-transform duration-500 group-hover:scale-110"
                    style={{ backgroundColor: perfume.liquidGlow }}
                  />

                  <img
                    src={perfume.bottleImage}
                    alt={`${perfume.name} bottle`}
                    className="relative z-10 h-[135px] w-[135px] object-contain mix-blend-screen brightness-105 contrast-110 transition-transform duration-500 group-hover:scale-105"
                  />

                  <img
                    src={perfume.image}
                    alt={perfume.name}
                    className="pointer-events-none absolute right-2 bottom-0 z-20 h-12 w-12 object-contain drop-shadow-[0_8px_14px_rgba(0,0,0,0.85)] transition-transform duration-700 group-hover:scale-110 group-hover:rotate-6"
                  />
                </div>

                {/* Details + Size Pills + Buttons */}
                <div className="relative z-10">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="truncate font-display text-lg tracking-wide text-white">
                      {perfume.name}
                    </h3>
                    <span className="shrink-0 font-display text-lg text-[#E5C46B]">
                      ₹{activeSize.price}
                    </span>
                  </div>

                  <p className="mt-1 truncate text-[11px] text-[#E5C46B]/90">
                    {perfume.notes}
                  </p>

                  <p className="mt-1.5 line-clamp-2 text-[11px] leading-4 text-white/65">
                    {perfume.description}
                  </p>

                  {/* Size Selector */}
                  <div className="mt-3 flex flex-wrap items-center gap-1.5">
                    {perfume.sizes.map((sz) => {
                      const selected = activeSize.label === sz.label;
                      return (
                        <button
                          key={sz.label}
                          type="button"
                          onClick={() => handleSelectCardSize(perfume.catalogId, sz)}
                          className={`rounded-full border px-2.5 py-0.5 text-[10px] transition-all ${
                            selected
                              ? "border-[#E5C46B] bg-[#E5C46B] font-semibold text-[#28000A]"
                              : "border-white/20 bg-white/[0.02] text-white/70 hover:border-[#E5C46B]/60"
                          }`}
                        >
                          {sz.label} (₹{sz.price})
                        </button>
                      );
                    })}
                  </div>

                  {/* See More & Add to Cart */}
                  <div className="mt-3.5 grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => openModal(perfume)}
                      className="flex items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-white/25 bg-white/[0.04] px-2 py-2 text-[9.5px] font-medium uppercase tracking-[0.12em] text-white transition-all duration-300 hover:border-[#E5C46B] hover:text-[#E5C46B]"
                    >
                      <Eye size={12} />
                      See More
                    </button>

                    <button
                      type="button"
                      onClick={() => handleAdd(perfume, activeSize)}
                      className={`flex items-center justify-center gap-1.5 whitespace-nowrap rounded-full px-2 py-2 text-[9.5px] font-semibold uppercase tracking-[0.12em] transition-all duration-300 ${
                        isAdded
                          ? "bg-emerald-400 text-[#052014]"
                          : "bg-[#E5C46B] text-[#28000A] hover:scale-[1.02] hover:bg-[#f1d47e]"
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <Check size={12} />
                          Added
                        </>
                      ) : (
                        <>
                          <ShoppingBag size={12} />
                          Add to Cart
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* SEE MORE MODAL */}
      {modalPerfume && (
        <div
          onClick={() => setModalPerfume(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[780px] overflow-hidden rounded-3xl border border-white/15 bg-[#11080C] p-6 text-white shadow-[0_30px_90px_rgba(0,0,0,0.9)] sm:p-9"
          >
            <button
              type="button"
              onClick={() => setModalPerfume(null)}
              aria-label="Close modal"
              className="absolute right-5 top-5 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/80 transition-colors hover:border-[#E5C46B] hover:text-[#E5C46B]"
            >
              <X size={18} />
            </button>

            <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12">
              <div className="relative flex flex-col items-center justify-center rounded-2xl border border-white/10 bg-black/40 py-7 md:col-span-5">
                <div
                  className="pointer-events-none absolute h-44 w-44 rounded-full opacity-30 blur-[65px]"
                  style={{ backgroundColor: modalPerfume.liquidColor }}
                />
                <img
                  src={modalPerfume.bottleImage}
                  alt={modalPerfume.name}
                  className="relative z-10 h-48 w-48 object-contain mix-blend-screen"
                />
                <img
                  src={modalPerfume.image}
                  alt={modalPerfume.name}
                  className="relative z-10 -mt-6 h-16 w-16 object-contain drop-shadow-[0_10px_16px_rgba(0,0,0,0.8)]"
                />
                <span className="mt-2 text-[10px] tracking-[0.28em] text-[#E5C46B]">
                  SKU · {modalPerfume.sku}
                </span>
              </div>

              <div className="md:col-span-7">
                <p className="text-[10px] tracking-[0.28em] text-[#E5C46B]">
                  {modalPerfume.number} / 05 · {modalPerfume.subtitle}
                </p>

                <div className="mt-1 flex items-baseline justify-between">
                  <h3 className="font-display text-3xl sm:text-4xl">
                    {modalPerfume.name}
                  </h3>
                  <span className="font-display text-3xl text-[#E5C46B]">
                    ₹{modalSize?.price ?? modalPerfume.defaultSize.price}
                  </span>
                </div>

                <p className="mt-3 text-xs leading-6 text-white/75">
                  {modalPerfume.description}
                </p>

                <div className="mt-5 space-y-2 rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-xs">
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.22em] text-[#E5C46B]">
                      Top Notes:{" "}
                    </span>
                    <span className="text-white/85">
                      {modalPerfume.pyramid.top}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.22em] text-[#E5C46B]">
                      Heart Notes:{" "}
                    </span>
                    <span className="text-white/85">
                      {modalPerfume.pyramid.heart}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.22em] text-[#E5C46B]">
                      Base Notes:{" "}
                    </span>
                    <span className="text-white/85">
                      {modalPerfume.pyramid.base}
                    </span>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-4 text-[11px] text-white/70">
                    <span className="flex items-center gap-1.5">
                      <Clock size={14} className="text-[#E5C46B]" />
                      {modalPerfume.longevity}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Droplets size={14} className="text-[#E5C46B]" />
                      {modalPerfume.maceration}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    {modalPerfume.sizes.map((sz) => {
                      const active = modalSize?.label === sz.label;
                      return (
                        <button
                          key={sz.label}
                          type="button"
                          onClick={() => {
                            setModalSize(sz);
                            handleSelectCardSize(modalPerfume.catalogId, sz);
                          }}
                          className={`rounded-full border px-3.5 py-1 text-[11px] transition-all ${
                            active
                              ? "border-[#E5C46B] bg-[#E5C46B] font-semibold text-[#28000A]"
                              : "border-white/20 text-white/75 hover:border-[#E5C46B]"
                          }`}
                        >
                          {sz.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    handleAdd(modalPerfume, modalSize || modalPerfume.defaultSize);
                    setModalPerfume(null);
                  }}
                  className="mt-6 flex w-full items-center justify-center gap-2.5 rounded-full bg-[#E5C46B] py-3.5 text-xs font-semibold uppercase tracking-[0.22em] text-[#28000A] transition-transform duration-300 hover:scale-[1.01]"
                >
                  <ShoppingBag size={16} />
                  Add {modalSize?.label || modalPerfume.defaultSize.label} to Cart
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default PerfumeCollection;