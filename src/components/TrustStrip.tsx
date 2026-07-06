import React from 'react';
import { Language } from '../lib/translation';

interface TrustStripProps {
  language?: Language;
}

export default function TrustStrip({ language = 'vi' }: TrustStripProps) {
  const isVi = language === 'vi';

  return (
    <div className="bg-[#FFF7ED] py-12 border-b border-orange-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-[10px] font-black text-[#16A34A] uppercase tracking-widest block mb-1">
            {isVi ? 'Mua sạch phải xem được bằng chứng' : 'Clean food needs visible evidence'}
          </span>
          <h2 className="text-2xl sm:text-3xl font-black italic text-[#064E3B] uppercase leading-tight">
            {isVi ? 'GreenChain khác gì một chợ online thông thường?' : 'What makes GreenChain different?'}
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 mt-2">
            {isVi
              ? 'Chúng tôi không chỉ hiển thị sản phẩm đẹp. Mỗi tuyên bố quan trọng cần đi kèm bằng chứng, giới hạn và người chịu trách nhiệm.'
              : 'We do more than show good-looking produce. Important claims are paired with evidence, limitations, and a responsible party.'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
            <div>
              <span className="text-xs font-black text-[#16A34A] uppercase tracking-wider block mb-1">
                {isVi ? 'Bước 1' : 'Step 1'}
              </span>
              <h3 className="text-lg font-black uppercase text-[#064E3B] mb-2">
                {isVi ? 'Xem nhà cung cấp cam kết gì' : 'Read the supplier claim'}
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed mb-6">
                {isVi
                  ? 'Ví dụ: lô xoài được khai báo chín tự nhiên, không dùng chất ép chín.'
                  : 'Example: a mango batch is declared naturally ripened with no ripening agent used.'}
              </p>
            </div>
            <div className="bg-orange-50/50 rounded-xl p-3 border border-orange-100/80 text-[10px] text-gray-700">
              <div className="flex justify-between items-center mb-1.5 border-b border-orange-100/50 pb-1.5">
                <span className="font-extrabold text-orange-950">{isVi ? 'TUYÊN BỐ' : 'CLAIM'}</span>
                <span className="bg-emerald-100 text-[#064E3B] text-[8px] px-1 rounded font-bold uppercase">
                  {isVi ? 'Khớp mạnh' : 'Strong'}
                </span>
              </div>
              <p className="font-bold text-gray-900">{isVi ? 'Không dùng chất ép chín' : 'No ripening agent used'}</p>
              <p className="text-[9px] text-gray-500 mt-1 leading-tight">
                {isVi ? 'Tuyên bố của nhà cung cấp, cần xem bằng chứng đi kèm.' : 'Supplier claim, supported by attached evidence.'}
              </p>
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
            <div>
              <span className="text-xs font-black text-[#16A34A] uppercase tracking-wider block mb-1">
                {isVi ? 'Bước 2' : 'Step 2'}
              </span>
              <h3 className="text-lg font-black uppercase text-[#064E3B] mb-2">
                {isVi ? 'Kiểm tra bằng chứng đính kèm' : 'Check attached evidence'}
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed mb-6">
                {isVi
                  ? 'Bằng chứng có thể là xét nghiệm, chứng nhận, ảnh có siêu dữ liệu hoặc biên bản nhận kho.'
                  : 'Evidence may include lab tests, certificates, metadata photos, or warehouse receiving notes.'}
              </p>
            </div>
            <div className="bg-blue-50/50 rounded-xl p-3 border border-blue-100/80 text-[10px] text-gray-700">
              <div className="flex justify-between items-center mb-1.5 border-b border-blue-100/50 pb-1.5">
                <span className="font-extrabold text-blue-950">{isVi ? 'BẰNG CHỨNG' : 'EVIDENCE'}</span>
                <span className="bg-blue-100 text-blue-800 text-[8px] px-1 rounded font-bold uppercase">
                  {isVi ? 'Lab' : 'Lab'}
                </span>
              </div>
              <p className="font-bold text-gray-950">Eurofins Vietnam Screen #EVN-49012</p>
              <p className="text-[9px] text-gray-500 mt-1 leading-tight">
                {isVi ? 'Đã xét nghiệm - Organophosphates: ND ở ngưỡng &lt;0.005 ppm' : 'Tested - Organophosphates: ND at &lt;0.005 ppm'}
              </p>
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
            <div>
              <span className="text-xs font-black text-[#16A34A] uppercase tracking-wider block mb-1">
                {isVi ? 'Bước 3' : 'Step 3'}
              </span>
              <h3 className="text-lg font-black uppercase text-[#064E3B] mb-2">
                {isVi ? 'Biết ai chịu trách nhiệm' : 'Know who is responsible'}
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed mb-6">
                {isVi
                  ? 'Mỗi lô hàng cần có nhà cung cấp, người phụ trách và lịch sử chỉnh sửa rõ ràng.'
                  : 'Each batch should show the supplier, responsible person, and correction history.'}
              </p>
            </div>
            <div className="bg-emerald-50/50 rounded-xl p-3 border border-emerald-100/80 text-[10px] text-gray-700">
              <div className="flex justify-between items-center mb-1.5 border-b border-emerald-100/50 pb-1.5">
                <span className="font-extrabold text-[#064E3B]">{isVi ? 'CHỊU TRÁCH NHIỆM' : 'RESPONSIBLE PARTY'}</span>
                <span className="bg-[#F4B400] text-[#064E3B] text-[8px] px-1 rounded font-bold uppercase">
                  {isVi ? 'Đang hoạt động' : 'Active'}
                </span>
              </div>
              <p className="font-bold text-gray-900 leading-none">Trần Văn Sang</p>
              <p className="text-[9px] text-gray-500 mt-1">{isVi ? 'Đại diện Green Farm' : 'Green Farm representative'}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
