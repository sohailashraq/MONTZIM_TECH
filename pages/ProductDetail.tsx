import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Send, Instagram, CheckCircle } from 'lucide-react';
import Button from '../components/Button';
import SectionHeader from '../components/SectionHeader';
import ProductCard from '../components/ProductCard';
import { products, categories } from '../data';
import { View } from '../hooks/useNavigation';

const pageTransition = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
  transition: { duration: 0.4, ease: "easeInOut" as const }
};

const ProductDetail = ({ id, navigate }: { id: number, navigate: (view: View, params?: any) => void }) => {
  const product = products.find(p => p.id === id);
  
  useEffect(() => {
    window.scrollTo(0,0);
  }, [id]);

  if (!product) return <div>محصول یافت نشد</div>;

  return (
    <motion.div className="min-h-screen pt-24 pb-20" {...pageTransition}>
      <div className="container mx-auto px-4">
        <button 
          onClick={() => navigate('products')}
          className="flex items-center gap-2 text-slate-400 hover:text-gold-400 mb-8 transition-colors"
        >
          <ArrowRight size={20} /> بازگشت به محصولات
        </button>

        <div className="grid md:grid-cols-2 gap-12 mb-20">
          {/* Image */}
          <div className="relative group rounded-3xl overflow-hidden border border-gold-500/10 shadow-2xl glass-card aspect-square">
            <img 
              src={product.image} 
              alt={product.name} 
              className="w-full h-full object-cover" 
            />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent h-32" />
          </div>

          {/* Info */}
          <div className="flex flex-col justify-center space-y-8">
            <div>
              <span className="text-gold-500 font-bold tracking-wider text-sm uppercase mb-2 block border-b border-gold-500/20 pb-2 inline-block">
                {categories.find(c => c.id === product.category)?.label}
              </span>
              <h1 className="text-4xl md:text-6xl font-black text-white mb-4 drop-shadow-md">
                {product.name}
              </h1>
              <span className="text-3xl font-bold text-gold-neon block mb-6 text-left drop-shadow-[0_0_10px_rgba(255,215,0,0.4)]" dir="ltr">
                {product.price}
              </span>
              <p className="text-slate-300 text-lg leading-relaxed border-r-2 border-gold-500 pr-6">
                {product.description}
              </p>
            </div>

            {product.features && (
              <div className="space-y-4">
                <h3 className="text-white font-bold text-lg">ویژگی‌های کلیدی</h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {product.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-3 text-slate-400">
                       <CheckCircle size={18} className="text-gold-500" />
                       {feature}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button 
                onClick={() => window.open(product.telegramLink, '_blank')}
                variant="primary" 
                className="flex-1"
                icon={Send}
              >
                خرید از تلگرام
              </Button>
              <Button 
                onClick={() => window.open(product.instagramLink, '_blank')}
                variant="outline" 
                className="flex-1"
                icon={Instagram}
              >
                پیام در اینستاگرام
              </Button>
            </div>
          </div>
        </div>

        {/* Recommended */}
        <div className="border-t border-gold-500/10 pt-16">
          <SectionHeader title="شاید بپسندید" />
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
            {products
              .filter(p => p.category === product.category && p.id !== product.id)
              .slice(0, 3)
              .map(p => (
                <ProductCard key={p.id} product={p} onClick={() => navigate('product-detail', { id: p.id })} />
              ))
            }
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductDetail;