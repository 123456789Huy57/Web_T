import React, { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { Product } from '../types';
import { Language } from '../lib/translation';
import { productName } from '../lib/productCopy';

export interface Report {
  productId: string;
  stage: string;
  text: string;
}

interface ReportDialogProps {
  products: Product[];
  /** Sản phẩm chọn sẵn khi mở. null là đang đóng. */
  productId: string | null;
  language?: Language;
  onClose: () => void;
  onSubmit: (report: Report) => void;
}

const STAGES = {
  vi: ['Đăng ký lô', 'Thu hoạch', 'Kiểm nghiệm', 'Vận chuyển', 'Giao nhận', 'Không rõ bước nào'],
  en: ['Registration', 'Harvest', 'Inspection', 'Transportation', 'Delivery', 'Not sure'],
};
const MIN_LENGTH = 10;

export default function ReportDialog({ products, productId, language = 'vi', onClose, onSubmit }: ReportDialogProps) {
  const isVi = language === 'vi';
  const ref = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState('');
  const [stage, setStage] = useState(0);
  const [text, setText] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (productId && !dialog.open) {
      setSelected(productId);
      setStage(3);
      setText('');
      setError('');
      dialog.showModal();
    } else if (!productId && dialog.open) dialog.close();
  }, [productId]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim().length < MIN_LENGTH) {
      setError(isVi ? `Viết ít nhất ${MIN_LENGTH} ký tự để người rà soát hiểu điểm không khớp.` : `Write at least ${MIN_LENGTH} characters so the reviewer can follow.`);
      ref.current?.querySelector('textarea')?.focus();
      return;
    }
    onSubmit({ productId: selected, stage: STAGES.vi[stage], text: text.trim() });
  };

  const field = 'mt-1 w-full border border-slate-300 bg-white px-3 py-2.5 text-base text-slate-900 sm:text-sm';
  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => { if (e.target === ref.current) ref.current?.close(); }}
      aria-labelledby="report-title"
      className="report-dialog m-auto w-[calc(100%-2rem)] max-w-md rounded-lg border border-slate-200 bg-white p-0 text-slate-900"
    >
      <form onSubmit={submit} noValidate className="space-y-4 p-5 sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <h2 id="report-title" className="text-lg font-black">{isVi ? 'Báo cáo điểm nghi vấn' : 'Report a concern'}</h2>
          <button type="button" onClick={() => ref.current?.close()} aria-label={isVi ? 'Đóng' : 'Close'} className="-mr-2 -mt-2 flex h-11 w-11 items-center justify-center text-slate-600 hover:bg-slate-100">
            <X className="h-5 w-5" />
          </button>
        </div>
        <p className="text-sm text-slate-600">
          {isVi ? 'Sản phẩm sẽ chuyển sang “Đang rà soát” ngay sau khi gửi. Dữ liệu mô phỏng, tải lại trang là mất.' : 'The product moves to “Under review” right after you send this. Simulated data, reset on reload.'}
        </p>
        <label className="block text-sm font-bold">
          {isVi ? 'Sản phẩm' : 'Product'}
          <select value={selected} onChange={(e) => setSelected(e.target.value)} className={field}>
            {products.map((p) => <option key={p.id} value={p.id}>{productName(p, language)}</option>)}
          </select>
        </label>
        <label className="block text-sm font-bold">
          {isVi ? 'Bước có nghi vấn' : 'Stage'}
          <select value={stage} onChange={(e) => setStage(Number(e.target.value))} className={field}>
            {STAGES[language].map((s, i) => <option key={s} value={i}>{s}</option>)}
          </select>
        </label>
        <label className="block text-sm font-bold">
          {isVi ? 'Điểm không khớp' : 'What does not match'}
          <textarea
            rows={3}
            value={text}
            onChange={(e) => { setText(e.target.value); setError(''); }}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? 'report-error' : undefined}
            placeholder={isVi ? 'Ví dụ: có ảnh xe lạnh nhưng không có số đo nhiệt độ.' : 'For example: a cold truck photo but no temperature log.'}
            className={`${field} font-normal`}
          />
        </label>
        {error && <p id="report-error" role="alert" className="text-sm font-semibold text-rose-700">{error}</p>}
        <button type="submit" className="w-full bg-[#064E3B] py-3 text-sm font-bold text-white hover:bg-emerald-950">
          {isVi ? 'Gửi báo cáo' : 'Send report'}
        </button>
      </form>
    </dialog>
  );
}
