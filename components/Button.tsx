import React from 'react';
import { LucideIcon } from 'lucide-react';

interface ButtonProps {
  children: React.ReactNode;
  onClick?: (e?: React.MouseEvent) => void;
  variant?: 'primary' | 'secondary' | 'ghost' | 'glow' | 'outline' | 'gold';
  className?: string;
  icon?: LucideIcon;
  fullWidth?: boolean;
}

const Button: React.FC<ButtonProps> = ({ 
  children, 
  onClick, 
  variant = 'primary', 
  className = '', 
  icon: Icon, 
  fullWidth = false 
}) => {
  const baseStyle = "flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-bold transition-all duration-300 transform hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed";
  
  const variants = {
    primary: "bg-gradient-gold text-obsidian-900 shadow-[0_0_20px_rgba(212,175,55,0.4)] hover:shadow-[0_0_30px_rgba(212,175,55,0.6)] hover:brightness-110",
    secondary: "bg-transparent border border-gold-500/50 text-gold-400 hover:bg-gold-500/10 hover:border-gold-400 hover:shadow-[0_0_15px_rgba(212,175,55,0.2)]",
    ghost: "text-slate-400 hover:text-gold-300 hover:bg-white/5",
    glow: "bg-obsidian-800 border border-gold-900 text-gold-100 hover:border-gold-500 hover:shadow-[0_0_15px_rgba(212,175,55,0.3)]",
    outline: "border border-slate-700 text-slate-300 hover:border-gold-400 hover:text-gold-100",
    gold: "bg-gradient-to-r from-gold-400 to-gold-600 text-slate-950 border border-gold-300 hover:shadow-[0_0_25px_rgba(212,175,55,0.6)] hover:brightness-110"
  };

  return (
    <button 
      onClick={onClick} 
      className={`${baseStyle} ${variants[variant]} ${className} ${fullWidth ? 'w-full' : ''}`}
    >
      {Icon && <Icon size={20} />}
      {children}
    </button>
  );
};

export default Button;