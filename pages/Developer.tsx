import React from 'react';
import { motion } from 'framer-motion';
import { Code, Database, Globe, Briefcase, Mail, Github, Linkedin, Cpu, Star, Crown } from 'lucide-react';
import Button from '../components/Button';
import SectionHeader from '../components/SectionHeader';

const pageTransition = {
  initial: { opacity: 0, scale: 0.95 },
  animate: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 1.05 },
  transition: { duration: 0.5, ease: "easeOut" as const }
};

const Developer = () => {
  return (
    <motion.div 
      className="min-h-screen pt-24 pb-20 container mx-auto px-4 overflow-hidden relative"
      {...pageTransition}
    >
      {/* Golden Ambience Background */}
      <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-b from-gold-900/20 to-transparent pointer-events-none" />
      <div className="absolute top-20 right-0 w-96 h-96 bg-gold-500/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-20 left-0 w-96 h-96 bg-gold-600/5 rounded-full blur-[100px] pointer-events-none" />

      {/* Hero Header */}
      <div className="text-center mb-16 relative z-10">
        <div className="inline-block mb-4">
          <div className="bg-gradient-to-r from-gold-900 to-black border border-gold-500/30 p-1 rounded-full px-4 py-1 flex items-center gap-2 shadow-[0_0_15px_rgba(212,175,55,0.2)]">
             <Crown size={14} className="text-gold-400 animate-pulse" />
             <span className="text-gold-200 text-xs font-bold tracking-widest uppercase">Premium Developer Profile</span>
          </div>
        </div>
        <h1 className="text-5xl md:text-7xl font-black mb-6">
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-gold-200 via-gold-400 to-gold-600 drop-shadow-[0_0_10px_rgba(212,175,55,0.5)]">
            Frontend Master
          </span>
        </h1>
        <p className="text-gold-100/70 text-lg max-w-2xl mx-auto">
          توسعه‌دهنده فول‌استک و طراح رابط کاربری با تمرکز بر خلق تجربه‌های دیجیتال لوکس و مدرن.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8 items-start relative z-10">
        
        {/* Profile Card */}
        <motion.div 
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="md:col-span-1 bg-gradient-to-b from-slate-900 to-black border border-gold-500/30 rounded-3xl p-1 overflow-hidden shadow-[0_0_30px_rgba(212,175,55,0.15)] sticky top-24"
        >
          <div className="bg-slate-950 rounded-[22px] p-6 h-full relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-tr from-gold-500/5 via-transparent to-transparent opacity-50" />
            
            <div className="w-full aspect-square rounded-2xl overflow-hidden border-2 border-gold-500/20 mb-6 relative shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10" />
              <img 
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1000&auto=format&fit=crop" 
                alt="Developer" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute bottom-4 right-4 z-20 text-right">
                <h2 className="text-2xl font-bold text-white mb-1">Sohail Ashraq</h2>
                <p className="text-gold-400 text-sm font-medium">Senior Architect</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-3 text-slate-300 bg-slate-900/50 p-3 rounded-lg border border-white/5 hover:border-gold-500/30 transition-colors">
                <Briefcase size={18} className="text-gold-500" />
                <span className="text-sm">۵+ سال تجربه حرفه‌ای</span>
              </div>
              <div className="flex items-center gap-3 text-slate-300 bg-slate-900/50 p-3 rounded-lg border border-white/5 hover:border-gold-500/30 transition-colors">
                <Globe size={18} className="text-gold-500" />
                <span className="text-sm">مستقر در تهران، ایران</span>
              </div>
              <div className="flex items-center gap-3 text-slate-300 bg-slate-900/50 p-3 rounded-lg border border-white/5 hover:border-gold-500/30 transition-colors">
                <Mail size={18} className="text-gold-500" />
                <span className="text-sm" dir="ltr">dev@neontech.ir</span>
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <Button variant="gold" fullWidth onClick={() => window.open('https://github.com', '_blank')}>
                <Github size={20} />
              </Button>
              <Button variant="gold" fullWidth onClick={() => window.open('https://linkedin.com', '_blank')}>
                <Linkedin size={20} />
              </Button>
            </div>
          </div>
        </motion.div>

        {/* Content Side */}
        <div className="md:col-span-2 space-y-8">
           
           {/* About Section */}
           <motion.div 
             initial={{ y: 20, opacity: 0 }}
             animate={{ y: 0, opacity: 1 }}
             transition={{ delay: 0.3 }}
             className="bg-slate-950 border border-gold-500/20 rounded-3xl p-8 relative overflow-hidden"
           >
              <div className="absolute top-0 right-0 w-full h-1 bg-gradient-to-r from-transparent via-gold-500 to-transparent" />
              <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                <Star className="text-gold-500 fill-gold-500" size={24} />
                درباره من
              </h3>
              <p className="text-slate-400 leading-relaxed text-justify mb-6">
                من یک توسعه‌دهنده عاشق کدنویسی تمیز و رابط‌های کاربری چشم‌نواز هستم. 
                تخصص من در ایجاد وب‌سایت‌های مدرن، پرسرعت و واکنش‌گرا با استفاده از آخرین تکنولوژی‌های روز دنیاست.
                پروژه نئون‌تک نمونه‌ای از تلاش من برای ترکیب زیبایی‌شناسی سایبرپانک با عملکرد بی‌نقص است.
              </p>
              
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                 {[
                   { label: "پروژه‌های تکمیل شده", val: "40+" },
                   { label: "رضایت مشتریان", val: "100%" },
                   { label: "ساعات کدنویسی", val: "10k+" },
                   { label: "فنجان‌های قهوه", val: "∞" }
                 ].map((stat, idx) => (
                   <div key={idx} className="text-center p-3 rounded-xl bg-gold-500/5 border border-gold-500/10">
                      <h4 className="text-xl font-bold text-gold-400" dir="ltr">{stat.val}</h4>
                      <p className="text-xs text-slate-500">{stat.label}</p>
                   </div>
                 ))}
              </div>
           </motion.div>

           {/* Tech Stack */}
           <motion.div 
             initial={{ y: 20, opacity: 0 }}
             animate={{ y: 0, opacity: 1 }}
             transition={{ delay: 0.4 }}
             className="bg-slate-950 border border-gold-500/20 rounded-3xl p-8"
           >
              <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                <Cpu className="text-gold-500" size={24} />
                مهارت‌های فنی
              </h3>
              
              <div className="space-y-6">
                 <div>
                    <div className="flex justify-between mb-2 text-sm font-bold text-gold-200">
                       <span>Frontend Development</span>
                       <span>95%</span>
                    </div>
                    <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                       <div className="h-full bg-gradient-to-r from-gold-600 to-gold-400 w-[95%] shadow-[0_0_10px_rgba(212,175,55,0.5)]" />
                    </div>
                 </div>
                 
                 <div>
                    <div className="flex justify-between mb-2 text-sm font-bold text-gold-200">
                       <span>UI/UX Design</span>
                       <span>85%</span>
                    </div>
                    <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                       <div className="h-full bg-gradient-to-r from-gold-600 to-gold-400 w-[85%] shadow-[0_0_10px_rgba(212,175,55,0.5)]" />
                    </div>
                 </div>

                 <div>
                    <div className="flex justify-between mb-2 text-sm font-bold text-gold-200">
                       <span>Backend & API</span>
                       <span>80%</span>
                    </div>
                    <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                       <div className="h-full bg-gradient-to-r from-gold-600 to-gold-400 w-[80%] shadow-[0_0_10px_rgba(212,175,55,0.5)]" />
                    </div>
                 </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                 {['React.js', 'TypeScript', 'Tailwind CSS', 'Next.js', 'Node.js', 'Framer Motion'].map((tech) => (
                    <span key={tech} className="px-4 py-2 rounded-lg bg-slate-900 border border-gold-500/20 text-gold-100 text-sm font-bold hover:bg-gold-500/10 hover:border-gold-500/50 transition-all cursor-default">
                       {tech}
                    </span>
                 ))}
              </div>
           </motion.div>
        </div>
      </div>
      
      {/* Footer Quote */}
      <div className="mt-16 text-center">
         <p className="text-gold-600/50 font-display text-sm tracking-widest uppercase">
            Designed with <span className="text-gold-500">Gold</span> & Passion
         </p>
      </div>
    </motion.div>
  );
};

export default Developer;