import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Zap, ShoppingBag, TrendingUp, Star } from "lucide-react";
import Button from "../components/Button";
import SectionHeader from "../components/SectionHeader";
import ProductCard from "../components/ProductCard";
import AboutSection from "../components/AboutSection";
import { products, categories } from "../data";
import { IconMap } from "../utils/iconMap";
import { View } from "../hooks/useNavigation";

const pageTransition = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -10 },
  transition: { duration: 0.3, ease: "easeInOut" as const },
};

const heroSlides = [
  {
    src: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop",
    title: "آینده تکنولوژی",
    subtitle: "تجربه صدای فراگیر با هدفون‌های نئون",
    color: "from-blue-600/20",
  },
  {
    src: "https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?q=80&w=2070&auto=format&fit=crop",
    title: "قدرت بی‌پایان",
    subtitle: "تجهیزات گیمینگ حرفه‌ای برای برندگان",
    color: "from-red-600/20",
  },
  {
    src: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=2070&auto=format&fit=crop",
    title: "هوشمندی مطلق",
    subtitle: "زندگی متصل با ساعت‌های هوشمند",
    color: "from-purple-600/20",
  },
];

const brands = [
  "APPLE",
  "SAMSUNG",
  "XIAOMI",
  "SONY",
  "HUAWEI",
  "ASUS",
  "LOGITECH",
];

// Duplicate for marquee to ensure smooth infinite scroll
const marqueeBrands = [...brands, ...brands, ...brands, ...brands];

const Home = ({
  navigate,
  params,
}: {
  navigate: (view: View, params?: any) => void;
  params?: any;
}) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Auto-swap hero slides (Cinematic effect)
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  // Handle scrolling via params
  useEffect(() => {
    if (params?.scrollTo) {
      const element = document.getElementById(params.scrollTo);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: "smooth" });
        }, 100);
      }
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [params]);

  return (
    <motion.div {...pageTransition}>
      {/* Cinematic Hero Section */}
      <section className="relative h-[90vh] md:h-[95vh] w-full overflow-hidden flex items-center justify-center">
        {/* Background Slideshow (Ken Burns Effect) */}
        <AnimatePresence mode="popLayout">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="absolute inset-0 z-0"
          >
            <img
              src={heroSlides[currentSlide].src}
              alt="Hero Background"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-obsidian-900 via-obsidian-900/60 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-obsidian-900 via-transparent to-obsidian-900/20" />
            <div
              className={`absolute inset-0 bg-gradient-to-tr ${heroSlides[currentSlide].color} to-transparent opacity-30`}
            />
          </motion.div>
        </AnimatePresence>

        {/* Content Layer */}
        <div className="container mx-auto px-4 relative z-10 grid lg:grid-cols-2 gap-12 items-end lg:items-center h-full pb-20 lg:pb-0">
          <motion.div
            key={`text-${currentSlide}`}
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-right space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold-500/20 border border-gold-500/30 text-gold-300 text-sm font-bold backdrop-blur-md">
              <TrendingUp size={16} />
              <span>محصولات منتخب فصل</span>
            </div>

            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black leading-tight text-white tracking-tighter drop-shadow-2xl">
              {heroSlides[currentSlide].title}
            </h1>

            <p className="text-xl md:text-2xl text-slate-200 font-light max-w-lg drop-shadow-md">
              {heroSlides[currentSlide].subtitle}
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              <Button
                onClick={() => navigate("products")}
                variant="gold"
                icon={ShoppingBag}
              >
                شروع خرید
              </Button>
              <Button
                onClick={() => navigate("products", { category: "gaming" })}
                variant="outline"
                className="bg-black/30 backdrop-blur-sm hover:bg-black/50"
              >
                مشاهده محصولات
              </Button>
            </div>
          </motion.div>

          {/* Progress Indicators */}
          <div className="absolute bottom-8 left-0 w-full flex justify-center gap-3 z-20">
            {heroSlides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentSlide(idx)}
                className={`h-1.5 rounded-full transition-all duration-500 ${
                  idx === currentSlide
                    ? "w-16 bg-gold-500 shadow-[0_0_15px_rgba(212,175,55,1)]"
                    : "w-6 bg-white/20 hover:bg-white/40"
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Categories Quick Select */}
      <section className="py-20 relative -mt-10 z-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-7 gap-3">
            {categories.map((cat) => {
              const Icon = IconMap[cat.icon];
              return (
                <button
                  key={cat.id}
                  onClick={() => navigate("products", { category: cat.id })}
                  className="group relative glass-card p-3 rounded-2xl flex flex-col items-center justify-center gap-2 transition-all duration-300 hover:border-gold-500/50 hover:-translate-y-1 hover:shadow-[0_0_15px_rgba(212,175,55,0.15)] bg-obsidian-900/40 backdrop-blur-md"
                >
                  <div className="w-8 h-8 rounded-full bg-slate-800/80 flex items-center justify-center group-hover:bg-gold-500 transition-colors">
                    {Icon && (
                      <Icon
                        className="text-gold-200 group-hover:text-obsidian-900"
                        size={16}
                      />
                    )}
                  </div>
                  <span className="font-bold text-xs text-slate-300 group-hover:text-white text-center">
                    {cat.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Products Preview */}
      <section id="featured" className="py-20 relative">
        <div className="container mx-auto px-4">
          <SectionHeader
            title="محصولات پرطرفدار"
            subtitle="کالاهای برتر انتخاب شده برای این هفته"
          />

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {products
              .filter((p) => p.isFeatured)
              .map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onClick={() => navigate("product-detail", { id: product.id })}
                />
              ))}
            {products
              .filter((p) => !p.isFeatured)
              .slice(0, 2)
              .map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onClick={() => navigate("product-detail", { id: product.id })}
                />
              ))}
          </div>

          <div className="mt-12 text-center">
            <Button onClick={() => navigate("products")} variant="outline">
              مشاهده همه محصولات
            </Button>
          </div>
        </div>
      </section>

      {/* About Section on Home */}
      <section
        id="about"
        className="py-20 relative bg-gradient-to-b from-transparent to-obsidian-900/50"
      >
        <AboutSection />
      </section>

      {/* Brand Carousel Footer */}
      <section className="py-12 border-t border-gold-500/5 bg-obsidian-900/50 overflow-hidden relative">
        <div className="absolute inset-0 bg-gradient-to-r from-obsidian-900 via-transparent to-obsidian-900 z-10 pointer-events-none" />

        <div className="flex animate-scroll w-max gap-16 items-center">
          {marqueeBrands.map((brand, idx) => (
            <div
              key={idx}
              className="flex items-center gap-2 group cursor-default"
            >
              <span className="text-2xl md:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-b from-slate-700 to-slate-800 group-hover:from-gold-300 group-hover:to-gold-600 transition-all duration-500 drop-shadow-sm font-display tracking-widest opacity-50 group-hover:opacity-100">
                {brand}
              </span>
            </div>
          ))}
        </div>
      </section>
    </motion.div>
  );
};

export default Home;
