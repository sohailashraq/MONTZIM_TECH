import React from "react";
import { Zap, Send, Instagram, MapPin, Phone } from "lucide-react";
import { View } from "../hooks/useNavigation";

const Footer = ({
  navigate,
}: {
  navigate: (view: View, params?: any) => void;
}) => (
  <footer className="bg-obsidian-800 border-t border-gold-500/10 pt-16 pb-8 relative overflow-hidden">
    <div className="absolute top-0 right-1/4 w-96 h-96 bg-gold-500/5 rounded-full blur-3xl pointer-events-none" />
    <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-gold-600/5 rounded-full blur-3xl pointer-events-none" />

    <div className="container mx-auto px-4 relative z-10">
      <div className="grid md:grid-cols-4 gap-12 mb-12">
        <div className="col-span-1 md:col-span-2">
          <div className="flex items-center gap-2 mb-4">
            <Zap className="text-gold-500" fill="#D4AF37" />
            <span className="text-2xl font-display font-bold text-white">
              NEON<span className="text-gradient-gold">TECH</span>
            </span>
          </div>
          <p className="text-slate-400 mb-6 max-w-sm text-justify">
            مقصد نهایی شما برای لوازم جانبی موبایل با کیفیت و خدمات تعمیرات
            حرفه‌ای. کیفیت و نوآوری را با ما تجربه کنید.
          </p>
          <div className="flex gap-4">
            <a
              href="#"
              className="w-10 h-10 rounded-full bg-slate-800 border border-white/5 flex items-center justify-center text-white hover:bg-gold-500 hover:text-obsidian-900 transition-colors shadow-lg shadow-black/50"
            >
              <Send size={20} />
            </a>
            <a
              href="#"
              className="w-10 h-10 rounded-full bg-slate-800 border border-white/5 flex items-center justify-center text-white hover:bg-gold-500 hover:text-obsidian-900 transition-colors shadow-lg shadow-black/50"
            >
              <Instagram size={20} />
            </a>
          </div>
        </div>

        <div>
          <h3 className="text-white font-bold text-lg mb-4 border-b border-gold-500/30 inline-block pb-1">
            دسترسی سریع
          </h3>
          <ul className="space-y-2 text-slate-400">
            <li>
              <button
                onClick={() => navigate("products")}
                className="hover:text-gold-400 transition-colors text-right w-full"
              >
                جدیدترین‌ها
              </button>
            </li>
            <li>
              <button
                onClick={() => navigate("home", { scrollTo: "featured" })}
                className="hover:text-gold-400 transition-colors text-right w-full"
              >
                پرفروش‌ها
              </button>
            </li>
            <li>
              <button
                onClick={() => navigate("services")}
                className="hover:text-gold-400 transition-colors text-right w-full"
              >
                خدمات ما
              </button>
            </li>
            <li>
              <button
                onClick={() => navigate("contact")}
                className="hover:text-gold-400 transition-colors text-right w-full"
              >
                پشتیبانی
              </button>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-white font-bold text-lg mb-4 border-b border-gold-500/30 inline-block pb-1">
            اطلاعات تماس
          </h3>
          <ul className="space-y-2 text-slate-400">
            <li className="flex items-center gap-2">
              <MapPin size={16} className="text-gold-500" /> سرک خواجه صاحب ،
              خواجه عبدالله انصاری ۱۱
            </li>
            <li className="flex items-center gap-2" dir="ltr">
              <Phone size={16} className="text-gold-500" /> +93 789004619
            </li>
            <li className="flex items-center gap-2" dir="ltr">
              <Send size={16} className="text-gold-500" /> @Matin_king_M_1
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500">
        <p>© ۱۴۰۳ فروشگاه نئون‌تک. تمامی حقوق محفوظ است.</p>
        <div className="flex items-center gap-2">
          <span>توسعه توسط</span>
          <span className="text-gradient-gold font-bold">FrontendMaster</span>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
