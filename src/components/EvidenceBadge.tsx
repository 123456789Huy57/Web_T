import React from 'react';
import { AlertTriangle, CheckCircle2, FileText } from 'lucide-react';
import type { EvidenceLevel } from '../types';
import type { Language } from '../lib/translation';

const LOOK: Record<EvidenceLevel, { tone: string; icon: typeof FileText }> = {
  1: { tone: 'bg-emerald-50 text-emerald-800 border-emerald-200', icon: CheckCircle2 },
  2: { tone: 'bg-blue-50 text-blue-800 border-blue-200', icon: FileText },
  3: { tone: 'bg-gray-50 text-gray-700 border-gray-200', icon: FileText },
  4: { tone: 'bg-orange-50 text-orange-800 border-orange-200', icon: AlertTriangle },
};

/** Cấp của bằng chứng tốt nhất, dùng chung cho mọi màn. Cấp 1 là cao nhất, cấp 4 là tự khai. */
export const levelText = (level: EvidenceLevel, language: Language = 'vi', waiting = false) =>
  level === 4 && waiting ? (language === 'vi' ? 'Tự khai, chờ đối chiếu' : 'Self-declared, awaiting check')
    : level === 4 ? (language === 'vi' ? 'Chỉ có tự khai' : 'Self-declared only')
    : language === 'vi' ? `Cao nhất: cấp ${level}` : `Best: level ${level}`;

export default function EvidenceBadge({ level, waiting = false, language = 'vi' }: { level: EvidenceLevel; waiting?: boolean; language?: Language }) {
  const { tone, icon: Icon } = LOOK[level];
  return (
    <span className={`inline-flex items-center gap-1 border px-2 py-0.5 text-xs font-bold rounded-full ${tone}`}>
      <Icon className="h-3 w-3" aria-hidden="true" />
      <span>{levelText(level, language, waiting)}</span>
    </span>
  );
}
