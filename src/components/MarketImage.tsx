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
  produce: 'bg-emerald-50 text-emerald-900',
  farm: 'bg-lime-50 text-emerald-900',
  evidence: 'bg-slate-100 text-slate-700',
  neutral: 'bg-stone-100 text-slate-700',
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
    return (
      <div className={`flex flex-col items-center justify-center gap-2 px-4 text-center ${toneClass[tone]} ${className}`}>
        <Icon className="h-6 w-6" aria-hidden="true" />
        <span className="text-xs font-semibold leading-snug">{fallbackLabel || alt}</span>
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
