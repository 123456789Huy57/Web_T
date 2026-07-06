import React, { useState } from 'react';
import { Leaf, ShieldCheck, Sprout } from 'lucide-react';

interface MarketImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  tone?: 'produce' | 'farm' | 'evidence' | 'neutral';
}

const toneClass = {
  produce: 'from-emerald-50 via-lime-100 to-yellow-100 text-emerald-950',
  farm: 'from-emerald-100 via-sky-50 to-lime-100 text-emerald-950',
  evidence: 'from-slate-50 via-emerald-50 to-white text-slate-800',
  neutral: 'from-slate-100 via-white to-stone-100 text-slate-800',
};

export default function MarketImage({
  src,
  alt,
  className = '',
  fallbackLabel,
  tone = 'produce',
}: MarketImageProps) {
  const [failed, setFailed] = useState(!src);

  if (failed) {
    const Icon = tone === 'evidence' ? ShieldCheck : tone === 'farm' ? Sprout : Leaf;
    const shortLabel = (fallbackLabel || alt).split(/\s+/).slice(0, 4).join(' ');
    return (
      <div className={`relative overflow-hidden bg-gradient-to-br ${toneClass[tone]} ${className}`}>
        <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.9),rgba(255,255,255,0.05)_42%,rgba(6,78,59,0.18)),radial-gradient(circle_at_78%_22%,rgba(244,180,0,0.28),transparent_24%),radial-gradient(circle_at_24%_76%,rgba(22,163,74,0.28),transparent_28%)]" />
        {tone === 'produce' && (
          <>
            <div className="absolute right-[16%] top-[22%] h-14 w-14 rounded-full bg-[#F4B400]/75 shadow-[0_10px_26px_rgba(6,78,59,0.16)]" />
            <div className="absolute right-[31%] top-[31%] h-12 w-12 rounded-full bg-[#16A34A]/70 shadow-[0_10px_26px_rgba(6,78,59,0.14)]" />
            <div className="absolute right-[23%] top-[46%] h-10 w-10 rounded-full bg-rose-300/70 shadow-[0_10px_26px_rgba(6,78,59,0.12)]" />
          </>
        )}
        <div className="absolute left-0 right-0 bottom-0 h-20 bg-gradient-to-t from-emerald-950/70 via-emerald-950/20 to-transparent" />
        <div className="relative h-full w-full flex flex-col items-center justify-center text-center px-4">
          <div className="h-10 w-10 rounded-full bg-white/85 border border-white shadow-sm flex items-center justify-center mb-2">
            <Icon className="h-4 w-4 text-emerald-800" />
          </div>
          <span className="max-w-[12rem] text-[11px] font-black uppercase leading-tight drop-shadow-sm">{shortLabel}</span>
        </div>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
    />
  );
}
