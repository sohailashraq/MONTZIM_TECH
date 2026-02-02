import React from 'react';
import { motion } from 'framer-motion';
import { Send, Instagram } from 'lucide-react';
import Button from '../components/Button';
import SectionHeader from '../components/SectionHeader';

const pageTransition = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
  transition: { duration: 0.4, ease: "easeInOut" as const }
};

const Contact = () => (
  <motion.div className="min-h-screen pt-24 pb-20 container mx-auto px-4 flex items-center justify-center" {...pageTransition}>
     <div className="w-full max-w-lg">
        <SectionHeader title="تماس با ما" subtitle="پاسخگویی در کمتر از چند دقیقه" />
        
        <div className="glass-panel p-8 rounded-3xl shadow-2xl space-y-6">
           <div className="space-y-4">
              <div>
                <label className="text-gold-200 text-sm font-bold ml-1 mb-2 block">نام</label>
                <input type="text" className="w-full bg-slate-900/50 border border-slate-700/50 rounded-xl p-4 text-white focus:border-gold-500 focus:outline-none transition-colors" placeholder="نام شما" />
              </div>
              <div>
                <label className="text-gold-200 text-sm font-bold ml-1 mb-2 block">شماره تماس</label>
                <input type="tel" dir="ltr" className="w-full bg-slate-900/50 border border-slate-700/50 rounded-xl p-4 text-white text-right focus:border-gold-500 focus:outline-none transition-colors" placeholder="0912..." />
              </div>
              <div>
                <label className="text-gold-200 text-sm font-bold ml-1 mb-2 block">پیام</label>
                <textarea rows={4} className="w-full bg-slate-900/50 border border-slate-700/50 rounded-xl p-4 text-white focus:border-gold-500 focus:outline-none transition-colors" placeholder="چطور می‌توانیم کمکتان کنیم؟" />
              </div>
           </div>
           
           <Button variant="primary" fullWidth icon={Send} onClick={() => alert("این یک نسخه دمو است! لطفاً از طریق شبکه‌های اجتماعی تماس بگیرید.")}>
             ارسال پیام
           </Button>

           <div className="flex items-center gap-4 pt-4">
              <div className="h-px flex-1 bg-white/10" />
              <span className="text-slate-500 text-sm">یا</span>
              <div className="h-px flex-1 bg-white/10" />
           </div>

           <div className="grid grid-cols-2 gap-4">
             <Button variant="ghost" className="bg-[#229ED9]/10 text-[#229ED9] hover:bg-[#229ED9] hover:text-white" icon={Send} onClick={() => window.open('https://t.me/', '_blank')}>
               تلگرام
             </Button>
             <Button variant="ghost" className="bg-[#E1306C]/10 text-[#E1306C] hover:bg-[#E1306C] hover:text-white" icon={Instagram} onClick={() => window.open('https://instagram.com/', '_blank')}>
               اینستاگرام
             </Button>
           </div>
        </div>
     </div>
  </motion.div>
);

export default Contact;