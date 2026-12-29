import React, { useState } from 'react';
import type { Claim, ClaimEvidenceFit, Product } from '../types';
import { displayClaimText, productName } from '../lib/productCopy';
import { typeLevelText, waitingClaims } from '../lib/lotRules';
import type { Action } from '../lib/governance';

type Fit = Extract<ClaimEvidenceFit, 'Strong' | 'Partial' | 'Not relevant'>;
const RESULT: Record<Fit, string> = { Strong: 'Khớp với tuyên bố', Partial: 'Khớp một phần', 'Not relevant': 'Không khớp' };

/** Quản trị đối chiếu giấy tờ nhà cung cấp nộp. Chưa đối chiếu thì mọi giấy tờ tính là tự khai. */
export default function EvidenceReview({ products, onAct }: { products: Product[]; onAct: (action: Action) => boolean }) {
  const waiting = waitingClaims(products);
  return (
    <section aria-labelledby="waiting-title" className="border border-gray-200 bg-white">
      <h2 id="waiting-title" className="px-5 pt-4 text-lg font-extrabold text-gray-900">Bằng chứng chờ đối chiếu</h2>
      <p className="px-5 pb-4 pt-1 text-sm text-gray-600">
        {waiting.length ? 'Giấy tờ nhà cung cấp nộp tính là tự khai tới khi có kết quả ở đây.' : 'Không có giấy tờ nào đang chờ. Lô mới đăng ở khu nhà cung cấp sẽ hiện tại đây.'}
      </p>
      {waiting.length > 0 && (
        <ul className="divide-y divide-gray-200 border-t border-gray-200">
          {waiting.map(({ product, claim }) => <Item key={claim.id} product={product} claim={claim} onAct={onAct} />)}
        </ul>
      )}
    </section>
  );
}

function Item({ product, claim, onAct }: { key?: React.Key; product: Product; claim: Claim; onAct: (action: Action) => boolean }) {
  const [fit, setFit] = useState<Fit>('Not relevant');
  const [note, setNote] = useState('');
  const save = (e: React.FormEvent) => {
    e.preventDefault();
    onAct({ type: 'review-evidence', productId: product.id, claimId: claim.id, fit, note, actor: 'Quản trị GreenChain (bản chạy thử)', role: 'admin' });
  };
  return (
    <li className="grid gap-4 px-5 py-4 lg:grid-cols-2">
      <div className="min-w-0 text-sm text-gray-600">
        <p className="font-bold text-gray-900">{productName(product, 'vi')} <span className="font-medium text-gray-600">({product.supplierName})</span></p>
        <p className="mt-0.5 break-words">Tuyên bố: {displayClaimText(claim.title, 'vi')}</p>
        <p className="mt-0.5 break-words">Tài liệu: {claim.evidence.assurance}</p>
        <p className="mt-0.5">Nhà cung cấp ghi loại: <strong className="text-gray-900">{displayClaimText(claim.evidence.type, 'vi')}</strong>. {typeLevelText(claim.evidence.type)}</p>
      </div>
      <form onSubmit={save} className="grid gap-2 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)_auto] sm:items-end">
        <label className="text-sm font-bold text-gray-700">Kết quả
          <select value={fit} onChange={(e) => setFit(e.target.value as Fit)} className="mt-1 h-11 w-full border border-gray-300 bg-white px-2 text-sm font-medium text-gray-900">
            {(Object.keys(RESULT) as Fit[]).map((key) => <option key={key} value={key}>{RESULT[key]}</option>)}
          </select>
        </label>
        <label className="text-sm font-bold text-gray-700">Lý do
          <input required value={note} onChange={(e) => setNote(e.target.value)} className="mt-1 h-11 w-full border border-gray-300 bg-white px-3 text-sm font-medium text-gray-900" />
        </label>
        <button type="submit" className="min-h-11 bg-[#064E3B] px-5 text-sm font-bold text-white hover:bg-emerald-950">Ghi kết quả</button>
      </form>
    </li>
  );
}
