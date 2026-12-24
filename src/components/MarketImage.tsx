import React, { useEffect, useRef, useState } from 'react';
import { Apple, Carrot, Cherry, Egg, Fish, Gift, Leaf, Milk, ShieldCheck, Sprout, Tractor, Wheat, type LucideIcon } from 'lucide-react';

interface MarketImageProps {
  src?: string;
  alt: string;
  className?: string;
  /** Chữ hiện dưới biểu tượng khi không có ảnh. Bỏ trống khi tên đã nằm ngay cạnh ảnh. */
  fallbackLabel?: string;
  /** Biểu tượng riêng cho ảnh này, thay cho biểu tượng đoán theo tên. */
  icon?: LucideIcon;
  tone?: 'produce' | 'farm' | 'evidence' | 'neutral' | 'dark';
}

const toneClass = {
  produce: 'bg-emerald-50 text-emerald-800',
  farm: 'bg-lime-50 text-emerald-800',
  evidence: 'bg-slate-100 text-slate-600',
  neutral: 'bg-stone-100 text-stone-600',
  dark: 'bg-[#0B5D47] text-emerald-200/40',
};

const ICONS: Array<[RegExp, LucideIcon]> = [
  [/farm|organics|fresh$/i, Tractor],
  [/trứng|egg/i, Egg], [/cá |hải sản|fish|seafood|bass/i, Fish], [/sữa|phô mai|milk|cheese|dairy/i, Milk],
  [/gạo|rice|khô|pantry|dry/i, Wheat], [/quà|biếu|gift/i, Gift], [/dâu|strawberr|berr/i, Cherry],
  [/rau|nấm|vegetable|herb|spinach|green/i, Carrot],
  [/xoài|mango|trái cây|fruit|chanh|cam|dừa|bưởi/i, Apple],
];

/**
 * Lớp nền có biểu tượng luôn nằm dưới. Ảnh tải xong thì hiện dần lên trên,
 * nên mạng chậm hoặc ảnh hỏng vẫn không để lại ô trắng.
 */
export default function MarketImage({ src, alt, className = '', fallbackLabel, icon, tone = 'produce' }: MarketImageProps) {
  const [state, setState] = useState<'loading' | 'ready' | 'failed'>(src ? 'loading' : 'failed');
  const ref = useRef<HTMLImageElement>(null);
  useEffect(() => {
    setState(src ? 'loading' : 'failed');
    if (ref.current?.complete && ref.current.naturalWidth) setState('ready');
  }, [src]);

  const Icon = icon ?? (tone === 'evidence' ? ShieldCheck : ICONS.find(([re]) => re.test(alt))?.[1] ?? (tone === 'farm' ? Sprout : Leaf));
  const position = /(^|\s)absolute(\s|$)/.test(className) ? '' : 'relative';
  return (
    <div
      className={`${position} overflow-hidden ${toneClass[tone]} ${className}`}
      role={state === 'ready' ? undefined : 'img'}
      aria-label={state === 'ready' ? undefined : alt}
    >
      {/* Nền tối thường có chữ đè lên, nên biểu tượng nép góc phải trên. */}
      <div className={`absolute inset-0 flex flex-col gap-2 ${tone === 'dark' ? 'items-end p-5' : 'items-center justify-center px-3 text-center'}`} aria-hidden="true">
        <Icon className={tone === 'dark' ? 'h-10 w-10 sm:h-16 sm:w-16' : 'h-[34%] max-h-16 min-h-5 w-auto opacity-70'} strokeWidth={1.25} />
        {fallbackLabel && <span className="text-xs font-semibold leading-snug">{fallbackLabel}</span>}
      </div>
      {src && state !== 'failed' && (
        <img
          ref={ref}
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-200 ${state === 'ready' ? 'opacity-100' : 'opacity-0'}`}
          onLoad={() => setState('ready')}
          onError={() => setState('failed')}
        />
      )}
    </div>
  );
}
