import type { LucideIcon } from 'lucide-react';

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  badge?: string;
  onClick?: () => void;
  className?: string;
}

export default function FeatureCard({
  icon: Icon,
  title,
  description,
  badge,
  onClick,
  className = ''
}: FeatureCardProps) {
  const isClickable = !!onClick;
  const Component = isClickable ? 'button' : 'div';

  return (
    <Component
      onClick={onClick}
      type={isClickable ? 'button' : undefined}
      className={`group text-left relative flex flex-col gap-4 p-6 rounded-2xl border border-slate-800 bg-gradient-to-b from-slate-900/30 to-slate-950/60 hover:from-slate-900/60 hover:to-slate-950 hover:border-brand-500/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-brand-500/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 ${
        isClickable ? 'cursor-pointer w-full' : ''
      } ${className}`}
    >
      {/* Top row: Icon and Optional Badge */}
      <div className="flex items-center justify-between w-full">
        <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl text-brand-400 group-hover:text-brand-300 group-hover:border-brand-500/20 group-hover:bg-brand-500/5 group-hover:scale-105 transition-all duration-300" aria-hidden="true">
          <Icon className="w-6 h-6" />
        </div>
        
        {badge && (
          <span className="text-[10px] font-semibold tracking-wider text-brand-300 bg-brand-500/10 border border-brand-500/20 px-2 py-0.5 rounded-full uppercase">
            {badge}
          </span>
        )}
      </div>

      {/* Title & Description */}
      <div className="space-y-2">
        <h3 className="text-lg font-semibold text-white tracking-tight group-hover:text-brand-200 transition-colors duration-200">
          {title}
        </h3>
        <p className="text-sm text-slate-400 leading-relaxed font-light">
          {description}
        </p>
      </div>

      {/* Decorative subtle gradient glow border line at the bottom */}
      <div className="absolute bottom-0 left-6 right-6 h-[1px] bg-gradient-to-r from-transparent via-brand-500/0 to-transparent group-hover:via-brand-500/30 transition-all duration-500" />
    </Component>
  );
}
