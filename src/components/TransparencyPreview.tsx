import React from 'react';
import { ArrowRight, CheckCircle, ShieldCheck } from 'lucide-react';
import { Language } from '../lib/translation';
import MarketImage from './MarketImage';

interface TransparencyPreviewProps {
  onViewDetail: () => void;
  language?: Language;
}

export default function TransparencyPreview({ onViewDetail, language = 'vi' }: TransparencyPreviewProps) {
  const isVi = language === 'vi';

  return (
    <div className="bg-white py-12 border-b border-gray-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <span className="text-[10px] font-black text-[#16A34A] uppercase tracking-widest block mb-1">
            {isVi ? 'Hồ sơ bằng chứng của lô hàng' : 'Batch evidence profile'}
          </span>
          <h2 className="text-2xl sm:text-3xl font-black italic text-[#064E3B] uppercase">
            {isVi ? 'Sản phẩm truy xuất tiêu điểm' : 'Traceability spotlight'}
          </h2>
          <p className="text-xs text-gray-500 mt-1 max-w-2xl">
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
              fallbackLabel={isVi ? 'Xoài Đồng Tháp' : 'Dong Thap mango'}
              tone="produce"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-black/80 lg:from-black/15 lg:to-[#064E3B]/85 via-black/45 to-transparent" />

            <div className="absolute bottom-6 left-6 right-6">
              <span className="bg-[#F4B400] text-[#064E3B] text-[9px] font-black px-2 py-0.5 rounded-full uppercase tracking-wider">
                {isVi ? 'Lô hàng tiêu điểm' : 'Selected batch'}
              </span>
              <h3 className="text-2xl font-black uppercase mt-1">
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
                  <span className="text-xs text-emerald-100 uppercase tracking-widest font-black">
                    Batch ID: BATCH-MANGO-20260615-001
                  </span>
                </div>
                <div className="flex items-center gap-1.5 bg-[#16A34A] text-white text-[10px] font-black px-2.5 py-0.5 rounded-full">
                  <CheckCircle className="h-3 w-3" />
                  <span>{isVi ? 'Không thay đổi sau công bố' : 'No changes detected'}</span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-6 text-xs">
                <div>
                  <span className="text-emerald-300 font-bold block text-[10px] uppercase">
                    {isVi ? 'Độ phủ bằng chứng' : 'Evidence coverage'}
                  </span>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="font-extrabold text-white">4/5 {isVi ? 'giai đoạn' : 'stages'}</span>
                    <div className="flex-1 h-1.5 bg-emerald-950 rounded-full overflow-hidden">
                      <div className="h-full bg-[#16A34A] rounded-full" style={{ width: '80%' }} />
                    </div>
                  </div>
                </div>

                <div>
                  <span className="text-emerald-300 font-bold block text-[10px] uppercase">
                    {isVi ? 'Cấp bằng chứng cao nhất' : 'Highest evidence level'}
                  </span>
                  <span className="text-white font-extrabold block mt-1">
                    {isVi ? 'Level 4 - Bằng chứng theo lô/sự kiện' : 'Level 4 - Batch/Event-level evidence'}
                  </span>
                </div>

                <div>
                  <span className="text-emerald-300 font-bold block text-[10px] uppercase">
                    {isVi ? 'Mức bảo đảm' : 'Evidence assurance'}
                  </span>
                  <span className="text-white font-extrabold block mt-1">
                    {isVi ? 'A3 - Đã kiểm tra siêu dữ liệu' : 'A3 - Metadata checked'}
                  </span>
                </div>

                <div>
                  <span className="text-emerald-300 font-bold block text-[10px] uppercase">
                    {isVi ? 'Bên chịu trách nhiệm' : 'Responsible party'}
                  </span>
                  <span className="text-white font-extrabold block mt-1">Green Farm</span>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-emerald-800/60 flex flex-col sm:flex-row items-center justify-between gap-4">
              <p className="text-[11px] text-emerald-200/90 leading-snug max-w-md">
                {isVi
                  ? 'Hồ sơ cho thấy tuyên bố của nhà cung cấp, ảnh và chứng từ theo từng bước. Phần kỹ thuật được đặt trong mục riêng để tránh gây rối khi mua hàng.'
                  : 'The profile shows supplier claims, photos, and records by stage. Technical details stay separate so shopping remains clear.'}
              </p>
              <button
                onClick={onViewDetail}
                className="bg-[#F4B400] hover:bg-[#e0a400] text-[#064E3B] font-black uppercase text-xs px-5 py-3 rounded-lg shadow-md flex items-center gap-1.5 transition-all active:scale-95 shrink-0"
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
