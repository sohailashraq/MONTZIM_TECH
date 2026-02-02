
import React from 'react';
import { motion } from 'framer-motion';
import { Send, Instagram } from 'lucide-react';
import { Product, Category } from '../types';
import { categories } from '../data';

const ProductCard: React.FC<{ product: Product; onClick: () => void }> = ({ product, onClick }) => (
  <motion.div 
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.3, ease: "easeOut" }}
    onClick={onClick}
    className="group relative glass-card rounded-xl overflow-hidden cursor-pointer flex flex-col h-full hover:z-20 transition-all duration-300 ease-out hover:shadow-[0_0_20px_rgba(212,175,55,0.3)] hover:-translate-y-1 hover:scale-[1.01] hover:border-gold-500/40"
  >
    <div className="relative h-40 overflow-hidden bg-black/20">
      <img 
        src={product.image} 
        alt={product.name} 
        className="w-full h-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-105" 
      />
      <div className="absolute top-2 right-2 bg-black/70 backdrop-blur-md px-2 py-0.5 rounded-lg text-[10px] font-bold text-gold-200 border border-gold-500/30">
        {categories.find(c => c.id === product.category)?.label}
      </div>
      
      {/* Compact Overlay */}
      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
         <span className="text-white text-xs font-bold border border-white/50 px-3 py-1 rounded-full bg-black/50 backdrop-blur-sm shadow-[0_0_10px_rgba(255,255,255,0.2)] transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
           نمایش
         </span>
      </div>
    </div>
    
    <div className="p-4 flex flex-col flex-grow">
      <div className="flex justify-between items-start mb-1">
        <h3 className="text-sm font-bold text-white group-hover:text-gold-400 transition-colors duration-200 line-clamp-1">
          {product.name}
        </h3>
      </div>
      
      <span className="text-base font-bold text-gold-neon mb-2 block text-left drop-shadow-[0_0_5px_rgba(255,215,0,0.5)] transition-all duration-300 group-hover:text-gold-300" dir="ltr">{product.price}</span>

      <p className="text-slate-500 text-xs mb-3 line-clamp-2 flex-grow group-hover:text-slate-400 transition-colors duration-300">{product.description}</p>
      
      <div className="grid grid-cols-2 gap-2 mt-auto">
        <a 
          href={product.telegramLink} 
          onClick={(e) => e.stopPropagation()} 
          target="_blank" 
          rel="noreferrer"
          className="flex items-center justify-center gap-1 py-1.5 rounded-lg bg-[#229ED9]/10 text-[#229ED9] border border-[#229ED9]/30 hover:bg-[#229ED9] hover:text-white transition-all duration-300 text-xs font-bold hover:shadow-[0_0_15px_rgba(34,158,217,0.5)]"
        >
          <Send size={12} />
        </a>
        <a 
          href={product.instagramLink}
          onClick={(e) => e.stopPropagation()} 
          target="_blank" 
          rel="noreferrer"
          className="flex items-center justify-center gap-1 py-1.5 rounded-lg bg-[#E1306C]/10 text-[#E1306C] border border-[#E1306C]/30 hover:bg-[#E1306C] hover:text-white transition-all duration-300 text-xs font-bold hover:shadow-[0_0_15px_rgba(225,48,108,0.5)]"
        >
          <Instagram size={12} />
        </a>
      </div>
    </div>
  </motion.div>
);

export default ProductCard;
