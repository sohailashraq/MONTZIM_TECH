
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import ProductCard from '../components/ProductCard';
import { products, categories } from '../data';
import { View } from '../hooks/useNavigation';

const pageTransition = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -10 },
  transition: { duration: 0.3, ease: "easeOut" as const }
};

const Products = ({ navigate, initialCategory }: { navigate: (view: View, params?: any) => void, initialCategory?: string }) => {
  const [activeCategory, setActiveCategory] = useState<string>(initialCategory || 'all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = products.filter(product => {
    const matchesCategory = activeCategory === 'all' || product.category === activeCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <motion.div className="min-h-screen pt-24 pb-20 container mx-auto px-4" {...pageTransition}>
      <SectionHeader title="محصولات ما" subtitle="جدیدترین لوازم جانبی دنیای تکنولوژی" />
      
      {/* Search & Filter */}
      <div className="sticky top-20 z-30 glass-panel p-4 rounded-2xl mb-8 shadow-2xl">
        <div className="flex flex-col md:flex-row gap-4 justify-between items-center">
          <div className="relative w-full md:w-96">
            <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            <input 
              type="text" 
              placeholder="جستجو در محصولات..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-900/50 border border-slate-700/50 rounded-xl py-3 pr-12 pl-4 text-white focus:outline-none focus:border-gold-500/50 focus:shadow-[0_0_15px_rgba(212,175,55,0.2)] transition-all placeholder:text-slate-600"
            />
          </div>
          <div className="flex gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-hide">
            <button 
              onClick={() => setActiveCategory('all')}
              className={`px-4 py-2 rounded-lg font-bold whitespace-nowrap transition-all border ${activeCategory === 'all' ? 'bg-gold-500 text-obsidian-900 border-gold-400 shadow-neon-strong scale-105' : 'bg-transparent border-slate-700 text-slate-400 hover:text-white hover:border-gold-500/50'}`}
            >
              همه
            </button>
            {categories.map(cat => (
              <button 
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-lg font-bold whitespace-nowrap transition-all border ${activeCategory === cat.id ? 'bg-gold-500 text-obsidian-900 border-gold-400 shadow-neon-strong scale-105' : 'bg-transparent border-slate-700 text-slate-400 hover:text-white hover:border-gold-500/50'}`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {filteredProducts.map(product => (
          <ProductCard key={product.id} product={product} onClick={() => navigate('product-detail', { id: product.id })} />
        ))}
        {filteredProducts.length === 0 && (
          <div className="col-span-full text-center py-20 text-slate-500">
            هیچ محصولی با این مشخصات پیدا نشد.
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default Products;
