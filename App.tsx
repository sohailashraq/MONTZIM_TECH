import React from "react";
import { AnimatePresence } from "framer-motion";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import Home from "./pages/Home";
import Products from "./pages/Products";
import ProductDetail from "./pages/ProductDetail";
import Services from "./pages/Services";
import Contact from "./pages/Contact";
import Developer from "./pages/Developer";
import { useNavigation } from "./hooks/useNavigation";

const App = () => {
  const { view, params, navigate } = useNavigation();

  return (
    <div className="min-h-screen text-slate-100 selection:bg-gold-500 selection:text-black font-sans bg-obsidian-900">
      <Navbar navigate={navigate} currentView={view} />

      <main>
        <AnimatePresence mode="wait">
          {view === "home" && (
            <Home key="home" navigate={navigate} params={params} />
          )}
          {view === "products" && (
            <Products
              key="products"
              navigate={navigate}
              initialCategory={params.category}
            />
          )}
          {view === "product-detail" && (
            <ProductDetail
              key="product-detail"
              id={params.id}
              navigate={navigate}
            />
          )}
          {view === "services" && <Services key="services" />}
          {view === "contact" && <Contact key="contact" />}
          {view === "developer" && <Developer key="developer" />}
        </AnimatePresence>
      </main>

      <ScrollToTop />
      <Footer navigate={navigate} />
    </div>
  );
};

export default App;
