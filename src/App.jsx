import { useRef, useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import { SLIDES } from "./data/slides";
import ExtractionScroll from "./sections/ExtractionScroll";
import PerfumeCollection from "./sections/PerfumeCollection";
import CartDrawer from "./components/CartDrawer";
import AboutSection from "./sections/AboutSection";
import WhyChooseUs from "./sections/WhyChooseUs";
import Footer from "./components/Footer"; 

function App() {
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [cartItems, setCartItems] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);

  const heroFlowerRef = useRef(null);
  const currentSlide = SLIDES[activeSlideIndex] || SLIDES[0];

  const handleAddToCart = (product) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.cartKey === product.cartKey);
      if (existing) {
        return prev.map((item) =>
          item.cartKey === product.cartKey
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const handleUpdateQty = (cartKey, delta) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.cartKey === cartKey
            ? { ...item, quantity: item.quantity + delta }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const handleRemoveItem = (cartKey) => {
    setCartItems((prev) => prev.filter((item) => item.cartKey !== cartKey));
  };

  const totalCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <main className="min-h-screen overflow-x-clip bg-[#1a050b]">
      {/* NAVBAR */}
      <Navbar
        backgroundColor={currentSlide.navbar}
        cartCount={totalCount}
        onOpenCart={() => setCartOpen(true)}
      />

      {/* HERO SECTION */}
      <Hero
        activeSlide={activeSlideIndex}
        onSlideChange={setActiveSlideIndex}
        heroFlowerRef={heroFlowerRef}
      />

      {/* CONTINUOUS SINGLE-LINE EXTRACTION & BOTTLE FILLING SEQUENCE */}
      <ExtractionScroll
        activeSlide={currentSlide}
        heroFlowerRef={heroFlowerRef}
      />

      {/* ALL PERFUMES ADD-TO-CART SECTION */}
      <PerfumeCollection onAddToCart={handleAddToCart} />

      {/* CART DRAWER */}
      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cartItems={cartItems}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
      />

      {/* ABOUT SECTION */}
      <AboutSection />


      {/* WHY CHOOSE US SECTION */}
      <WhyChooseUs activeSlide={currentSlide} />

      {/* FOOTER */}
      <Footer
        cartCount={totalCount}
        onOpenCart={() => setCartOpen(true)}
      />
      
    </main>
  );
}

export default App;
