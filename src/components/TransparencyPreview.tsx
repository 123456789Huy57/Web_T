import React from 'react';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import { IntegrityStatus } from '../types';
import StatusBadge from './StatusBadge';
import { Language } from '../lib/translation';
import MarketImage from './MarketImage';
import { productLevel, provenStages } from '../lib/lotRules';
import { MANGO_LOT } from '../lots';

interface TransparencyPreviewProps {
  onViewDetail: () => void;
  status: IntegrityStatus;
  language?: Language;
}

export default function TransparencyPreview({ onViewDetail, status, language = 'vi' }: TransparencyPreviewProps) {
  const isVi = language === 'vi';
  const { done, total } = provenStages(MANGO_LOT.productId)!;
  const level = productLevel({ id: MANGO_LOT.productId, claims: [] });

  return (
    <div className="bg-white py-12 border-b border-gray-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <span className="text-xs font-black text-[#15803D] block mb-1">
            {isVi ? 'Hồ sơ bằng chứng của lô hàng' : 'Batch evidence profile'}
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-[#064E3B] ">
            {isVi ? 'Sản phẩm truy xuất tiêu điểm' : 'Traceability spotlight'}
          </h2>
          <p className="text-xs text-gray-600 mt-1 max-w-2xl">
            {isVi
              ? 'Xem nhà cung cấp tuyên bố gì, bằng chứng nào đang được đính kèm, giới hạn của bằng chứng và bên chịu trách nhiệm.'
              : 'See supplier claims, attached evidence, evidence limits, and the responsible party before buying.'}
          </p>
        </div>

        <div className="bg-[#064E3B] text-white rounded-lg overflow-hidden shadow-lg border border-emerald-950 flex flex-col lg:flex-row items-stretch">
          <div className="lg:w-2/5 relative min-h-[240px]">
            <MarketImage
              src="https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&w=900&q=80"
              alt="Xoài Cát Chu Đồng Tháp"
              tone="dark"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#04372A] via-[#04372A]/40 to-transparent" />

            <div className="absolute bottom-6 left-6 right-6">
              <span className="bg-[#F4B400] text-[#064E3B] text-xs font-black px-2 py-0.5 rounded-full ">
                {isVi ? 'Lô hàng tiêu điểm' : 'Selected batch'}
              </span>
              <h3 className="text-2xl font-black mt-1">
                {isVi ? 'Xoài Cát Chu Đồng Tháp' : 'Dong Thap Cat Chu Mango'}
              </h3>
              <p className="text-xs text-emerald-200 mt-1">
                Green Farm - Đồng Tháp Farm Area A
              </p>
            </div>
          </div>

          <div className="lg:w-3/5 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-emerald-800/60 pb-4 mb-4">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-5 w-5 text-[#F4B400]" />
                  <span className="text-xs text-emerald-100 font-black">
                    {isVi ? 'Mã lô' : 'Batch ID'}: {MANGO_LOT.id}
                  </span>
                </div>
                <StatusBadge status={status} language={language} />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-6 text-xs">
                <div>
                  <span className="text-emerald-300 font-bold block text-xs ">
                    {isVi ? 'Bằng chứng ngoài tự khai' : 'Beyond self-declaration'}
                  </span>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="font-extrabold text-white">{done}/{total} {isVi ? 'bước' : 'stages'}</span>
                    <div className="flex-1 h-1.5 bg-emerald-950 rounded-full overflow-hidden">
                      <div className="h-full bg-[#16A34A] rounded-full" style={{ width: `${(done / total) * 100}%` }} />
                    </div>
                  </div>
                </div>

                <div>
                  <span className="text-emerald-300 font-bold block text-xs ">
                    {isVi ? 'Cấp bằng chứng cao nhất' : 'Highest evidence level'}
                  </span>
                  <span className="text-white font-extrabold block mt-1">
                    {isVi ? `Cấp ${level}, ảnh có vị trí và giờ chụp` : `Level ${level}, photos with location and time`}
                  </span>
                </div>

                <div>
                  <span className="text-emerald-300 font-bold block text-xs ">
                    {isVi ? 'Còn thiếu' : 'Still missing'}
                  </span>
                  <span className="text-white font-extrabold block mt-1">
                    {isVi ? 'Số đo nhiệt độ khi vận chuyển' : 'Temperature log for the trip'}
                  </span>
                </div>

                <div>
                  <span className="text-emerald-300 font-bold block text-xs ">
                    {isVi ? 'Bên chịu trách nhiệm' : 'Responsible party'}
                  </span>
                  <span className="text-white font-extrabold block mt-1">Green Farm</span>
                </div>
              </div>
            </div>

            {status === 'Corrected' && (
              <p className="mt-5 text-sm leading-relaxed text-emerald-100">
                {isVi ? '“Có hiệu chỉnh” nghĩa là một dòng ghi sai đã được thay. Dòng cũ vẫn hiện trong hồ sơ để đối chiếu.' : '“Corrected” means a wrong entry was replaced. The old entry stays visible in the record.'}
              </p>
            )}

            <div className="mt-8 pt-4 border-t border-emerald-800/60 flex flex-col sm:flex-row items-center justify-between gap-4">
              <p className="text-xs text-emerald-200/90 leading-snug max-w-md">
                {isVi
                  ? 'Hồ sơ cho thấy tuyên bố của nhà cung cấp, ảnh và chứng từ theo từng bước. Phần kỹ thuật được đặt trong mục riêng để tránh gây rối khi mua hàng.'
                  : 'The profile shows supplier claims, photos, and records by stage. Technical details stay separate so shopping remains clear.'}
              </p>
              <button
                onClick={onViewDetail}
                className="bg-[#F4B400] hover:bg-[#e0a400] text-[#064E3B] font-black text-xs px-5 py-3 rounded-lg shadow-md flex items-center gap-1.5 transition-all active:scale-95 shrink-0"
                id="transparency-preview-detail-cta"
              >
                <span>{isVi ? 'Xem hồ sơ bằng chứng' : 'View evidence detail'}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
