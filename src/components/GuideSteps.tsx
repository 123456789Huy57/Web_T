import React from 'react';
import { Check } from 'lucide-react';
import { Language } from '../lib/translation';

export interface GuideDone {
  record: boolean;
  report: boolean;
  resolve: boolean;
}

interface GuideStepsProps {
  done: GuideDone;
  language?: Language;
  onRecord: () => void;
  onReport: () => void;
  onResolve: () => void;
}

/** Lối đi cho người xem lần đầu: ba việc cho thấy đủ vòng đời của một khiếu nại. */
export default function GuideSteps({ done, language = 'vi', onRecord, onReport, onResolve }: GuideStepsProps) {
  const isVi = language === 'vi';
  const steps = [
    { ok: done.record, go: onRecord, name: isVi ? 'Mở hồ sơ lô xoài' : 'Open the mango batch record', desc: isVi ? 'Xem tuyên bố, bằng chứng và điều chưa chứng minh được.' : 'See the claims, the evidence and what it does not prove.' },
    { ok: done.report, go: onReport, name: isVi ? 'Báo cáo một điểm nghi vấn' : 'Report a concern', desc: isVi ? 'Sản phẩm chuyển sang “Đang rà soát”.' : 'The product moves to “Under review”.' },
    { ok: done.resolve, go: onResolve, name: isVi ? 'Xử lý ở trang quản trị' : 'Resolve it as an admin', desc: isVi ? 'Ghi kết quả, người mua thấy lại trên hồ sơ.' : 'Log the result, and buyers see it on the record.' },
  ];
  return (
    <section aria-labelledby="guide-title" className="mt-6 border border-emerald-900/15 bg-white">
      <h2 id="guide-title" className="px-5 pt-4 text-base font-black text-[#064E3B]">
        {isVi ? 'Xem thử trong 3 bước' : 'Try it in 3 steps'}
        <span className="ml-2 text-sm font-medium text-slate-600">{isVi ? 'Bản chạy thử, dữ liệu mô phỏng' : 'Demo with simulated data'}</span>
      </h2>
      <ol className="mt-3 grid grid-cols-1 border-t border-emerald-900/10 md:grid-cols-3">
        {steps.map((step, i) => (
          <li key={step.name} className="border-b border-emerald-900/10 last:border-b-0 md:border-b-0 md:border-r md:last:border-r-0">
            <button onClick={step.go} className="flex h-full w-full items-start gap-3 px-5 py-4 text-left hover:bg-emerald-50">
              <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-sm font-bold ${step.ok ? 'border-[#064E3B] bg-[#064E3B] text-white' : 'border-[#064E3B] text-[#064E3B]'}`}>
                {step.ok ? <Check className="animate-status h-4 w-4" aria-label={isVi ? 'Đã xem' : 'Done'} /> : i + 1}
              </span>
              <span>
                <span className="block text-sm font-bold text-slate-900 underline decoration-emerald-900/30 underline-offset-4">{step.name}</span>
                <span className="mt-1 block text-sm text-slate-600">{step.desc}</span>
              </span>
            </button>
          </li>
        ))}
      </ol>
    </section>
  );
}
