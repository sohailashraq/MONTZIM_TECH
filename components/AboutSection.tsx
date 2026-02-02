import React from "react";
import SectionHeader from "./SectionHeader";

const AboutSection = () => {
  return (
    <div className="container mx-auto px-4">
      <SectionHeader title="درباره نئون‌تک" />

      <div className="glass-panel rounded-3xl p-8 md:p-12 mb-12 flex flex-col md:flex-row gap-12 items-center">
        <div className="w-full md:w-1/3 aspect-[3/4] rounded-2xl overflow-hidden relative border border-gold-500/30 shadow-[0_0_20px_rgba(212,175,55,0.1)]">
          <img
            src="https://images.unsplash.com/photo-1556157382-97eda2d62296?q=80&w=1000&auto=format&fit=crop"
            alt="Shop Owner"
            className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
          <div className="absolute bottom-4 right-4 text-right">
            <h4 className="text-white font-bold text-xl">مبین تکنولوژی</h4>
            <p className="text-gold-400 text-sm">موسس و تکنسین ارشد</p>
          </div>
        </div>
        <div className="w-full md:w-2/3 space-y-6">
          <h3 className="text-3xl font-bold text-white">اشتیاق به تکنولوژی</h3>
          <p className="text-slate-300 leading-relaxed text-justify">
            نئون‌تک در سال ۱۳۹۵ به عنوان یک ایستگاه تعمیرات کوچک شروع به کار کرد
            و به مقصدی برتر برای لوازم جانبی موبایل تبدیل شد. ما به شفافیت، سرعت
            و کیفیت اعتقاد داریم. تمام محصولات توسط ما تست می‌شوند و تمامی
            تعمیرات دارای ضمانت هستند.
          </p>
          <div className="grid grid-cols-2 gap-4 pt-4">
            <div className="bg-obsidian-800/50 p-4 rounded-xl border border-gold-500/10 hover:border-gold-500/30 transition-colors">
              <h4
                className="text-gold-neon font-bold text-2xl mb-1 drop-shadow-[0_0_5px_rgba(255,215,0,0.5)]"
                dir="ltr"
              >
                +5k
              </h4>
              <p className="text-slate-400 text-sm">تعمیرات موفق</p>
            </div>
            <div className="bg-obsidian-800/50 p-4 rounded-xl border border-gold-500/10 hover:border-gold-500/30 transition-colors">
              <h4 className="text-gold-400 font-bold text-2xl mb-1" dir="ltr">
                100%
              </h4>
              <p className="text-slate-400 text-sm">قطعات اورجینال</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutSection;
