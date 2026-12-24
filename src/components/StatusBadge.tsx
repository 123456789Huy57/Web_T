import React from 'react';
import { CheckCircle2, PencilLine, Search } from 'lucide-react';
import { IntegrityStatus } from '../types';
import { Language } from '../lib/translation';

export const STATUS: Record<IntegrityStatus, { vi: string; en: string; tone: string; icon: typeof Search }> = {
  'No changes': { vi: 'Không có thay đổi', en: 'No changes', tone: 'bg-emerald-50 text-emerald-900 border-emerald-200', icon: CheckCircle2 },
  'Under Review': { vi: 'Đang rà soát', en: 'Under review', tone: 'bg-rose-50 text-rose-800 border-rose-200', icon: Search },
  Corrected: { vi: 'Có hiệu chỉnh', en: 'Corrected', tone: 'bg-amber-50 text-amber-900 border-amber-200', icon: PencilLine },
};

/** key theo trạng thái: khi trạng thái đổi, nhãn mới hiện vào một nhịp để người xem nhận ra. */
export default function StatusBadge({ status, language = 'vi' }: { status: IntegrityStatus; language?: Language }) {
  const { tone, icon: Icon, ...label } = STATUS[status];
  return (
    <span key={status} className={`animate-status inline-flex self-start sm:self-auto shrink-0 items-center gap-1.5 whitespace-nowrap border px-2.5 py-1 text-sm font-bold ${tone}`}>
      <Icon className="h-4 w-4" aria-hidden="true" />
      {label[language]}
    </span>
  );
}
