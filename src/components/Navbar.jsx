import { useState, useRef, useEffect } from "react";
import {
  Search,
  UserRound,
  ShoppingBag,
  Menu,
  X,
  ArrowRight,
} from "lucide-react";

const NAV_LINKS = [
  { name: "Home", href: "#" },
  { name: "Collections", href: "#collections" },
  { name: "Men", href: "#collections" },
  { name: "Women", href: "#collections" },
  { name: "About Us", href: "#about" },
];

function Navbar({
  backgroundColor = "rgba(80, 0, 20, 0.45)",
  cartCount = 0,
  onOpenCart,
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const searchRef = useRef(null);

  useEffect(() => {
    if (searchOpen) {
      searchRef.current?.focus();
    }
  }, [searchOpen]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    document
      .getElementById("collections")
      ?.scrollIntoView({ behavior: "smooth" });
    setSearchOpen(false);
  };

  const handleBagClick = () => {
    setMenuOpen(false);
    document
      .getElementById("collections")
      ?.scrollIntoView({ behavior: "smooth" });
    onOpenCart?.();
  };

  return (
    <header className="fixed top-0 left-0 z-50 w-full px-4 pt-4 md:px-10 md:pt-5">
      <nav
        style={{ backgroundColor }}
        className="relative mx-auto flex max-w-[1520px] items-center justify-between rounded-full border border-white/15 px-6 py-2.5 text-white shadow-[0_12px_40px_rgba(0,0,0,0.25)] backdrop-blur-xl transition-colors duration-700 md:px-9 md:py-3"
      >
        {/* LOGO */}
        <a href="#" className="group shrink-0">
          <h1 className="font-display text-lg tracking-[0.2em] transition-all duration-300 group-hover:tracking-[0.23em] md:text-xl">
            AURELIA LOTUS
          </h1>
          <p className="mt-0.5 text-[8px] tracking-[0.32em] text-white/65 transition-colors duration-300 group-hover:text-[#E5C46B] md:text-[10px]">
            MAISON LOTUS · PARIS
          </p>
        </a>

        {/* DESKTOP NAVIGATION */}
        <div className="hidden items-center gap-8 lg:flex xl:gap-10">
          {NAV_LINKS.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="group relative py-1.5 text-xs font-medium uppercase tracking-[0.18em] text-white/80 transition-colors duration-300 hover:text-[#E5C46B]"
            >
              {link.name}
              <span className="absolute bottom-0 left-1/2 h-[1.5px] w-0 -translate-x-1/2 bg-[#E5C46B] transition-all duration-300 ease-out group-hover:w-full" />
            </a>
          ))}
        </div>

        {/* RIGHT ICONS */}
        <div className="hidden items-center gap-3 md:flex">
          {/* EXPANDING SEARCH */}
          <div className="relative flex items-center">
            <form
              onSubmit={handleSearch}
              className={`flex items-center overflow-hidden rounded-full border transition-all duration-500 ease-in-out ${
                searchOpen
                  ? "w-48 border-white/25 bg-black/20 px-3.5 py-1.5 opacity-100 xl:w-60"
                  : "w-0 border-transparent px-0 py-0 opacity-0"
              }`}
            >
              <input
                ref={searchRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search fragrances..."
                className="w-full min-w-0 bg-transparent text-xs text-white outline-none placeholder:text-white/55"
              />
              {searchOpen && (
                <button
                  type="submit"
                  aria-label="Submit search"
                  className="ml-2 shrink-0 text-[#E5C46B] transition-transform hover:scale-110"
                >
                  <ArrowRight size={15} />
                </button>
              )}
            </form>

            <button
              type="button"
              onClick={() => {
                setSearchOpen(!searchOpen);
                if (searchOpen) setSearchQuery("");
              }}
              aria-label={searchOpen ? "Close search" : "Open search"}
              className={`ml-1 flex h-9 w-9 items-center justify-center rounded-full transition-all duration-300 hover:bg-white/10 ${
                searchOpen
                  ? "text-[#E5C46B]"
                  : "text-white/90 hover:text-[#E5C46B]"
              }`}
            >
              {searchOpen ? (
                <X size={18} strokeWidth={1.8} />
              ) : (
                <Search size={18} strokeWidth={1.8} />
              )}
            </button>
          </div>

          {/* ACCOUNT */}
          <button
            type="button"
            aria-label="Account"
            className="flex h-9 w-9 items-center justify-center rounded-full text-white/90 transition-all duration-300 hover:bg-white/10 hover:text-[#E5C46B]"
          >
            <UserRound size={18} strokeWidth={1.8} />
          </button>

          {/* SHOPPING BAG */}
          <button
            type="button"
            onClick={handleBagClick}
            aria-label="Shopping bag"
            className="relative flex h-9 w-9 items-center justify-center rounded-full text-white/90 transition-all duration-300 hover:bg-white/10 hover:text-[#E5C46B]"
          >
            <ShoppingBag size={18} strokeWidth={1.8} />
            {cartCount > 0 && (
              <span className="absolute right-0.5 top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#E5C46B] text-[9px] font-bold text-[#28000A] shadow-sm">
                {cartCount}
              </span>
            )}
          </button>
        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex h-9 w-9 items-center justify-center rounded-full text-white transition-colors hover:bg-white/10 hover:text-[#E5C46B] md:hidden"
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        {/* MOBILE NAVIGATION */}
        {menuOpen && (
          <div className="absolute left-0 top-[calc(100%+12px)] w-full rounded-3xl border border-white/15 bg-black/80 p-6 shadow-2xl backdrop-blur-2xl md:hidden">
            <div className="flex flex-col gap-4">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="group flex items-center justify-between py-1 text-xs font-medium uppercase tracking-[0.2em] text-white/90 transition-all duration-300 hover:translate-x-1.5 hover:text-[#E5C46B]"
                >
                  {link.name}
                  <ArrowRight
                    size={15}
                    className="opacity-0 transition-all duration-300 group-hover:opacity-100"
                  />
                </a>
              ))}

              <form
                onSubmit={handleSearch}
                className="mt-1 flex items-center gap-3 rounded-full border border-white/20 bg-white/5 px-4 py-2.5"
              >
                <Search size={16} className="shrink-0 text-white/60" />
                <input
                  type="text"
                  placeholder="Search fragrances..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-transparent text-xs text-white outline-none placeholder:text-white/50"
                />
                <button type="submit" aria-label="Submit search">
                  <ArrowRight size={16} className="text-[#E5C46B]" />
                </button>
              </form>

              <div className="flex items-center gap-6 border-t border-white/15 pt-4">
                <button
                  type="button"
                  aria-label="Account"
                  className="flex items-center gap-2 text-xs tracking-wider text-white/80 hover:text-[#E5C46B]"
                >
                  <UserRound size={18} /> Account
                </button>

                <button
                  type="button"
                  onClick={handleBagClick}
                  aria-label="Shopping bag"
                  className="relative flex items-center gap-2 text-xs tracking-wider text-white/80 hover:text-[#E5C46B]"
                >
                  <ShoppingBag size={18} /> Bag
                  {cartCount > 0 && (
                    <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#E5C46B] text-[9px] font-bold text-[#28000A]">
                      {cartCount}
                    </span>
                  )}
                </button>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}

export default Navbar;