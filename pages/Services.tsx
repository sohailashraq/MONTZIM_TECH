import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import Button from '../components/Button';
import SectionHeader from '../components/SectionHeader';
import { services } from '../data';
import { IconMap } from '../utils/iconMap';

const pageTransition = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
  transition: { duration: 0.4, ease: "easeInOut" as const }
};

const Services = () => {
  return (
    <motion.div className="min-h-screen pt-24 pb-20 container mx-auto px-4" {...pageTransition}>
      <SectionHeader title="خدمات حرفه‌ای" subtitle="تعمیرات تخصصی و نصب نرم‌افزار توسط تکنسین‌های مجرب" />
      
      <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
        {services.map((service, index) => {
          const Icon = IconMap[service.iconName];
          return (
            <motion.div 
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="group glass-card p-8 rounded-2xl flex flex-col hover:-translate-y-2 transition-all duration-300"
            >
              <div className="w-16 h-16 bg-slate-800/50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-gold-500 transition-colors duration-300">
                {Icon && <Icon size={32} className="text-gold-500 group-hover:text-obsidian-900" />}
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">{service.title}</h3>
              <p className="text-slate-400 mb-8 flex-grow">{service.description}</p>
              <Button 
                variant="secondary" 
                fullWidth
                onClick={() => window.open(service.telegramLink, '_blank')}
                icon={ArrowLeft}
              >
                رزرو نوبت
              </Button>
            </motion.div>
          )
        })}
      </div>
    </motion.div>
  );
};

export default Services;