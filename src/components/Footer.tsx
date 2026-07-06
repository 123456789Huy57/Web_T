import React, { useState } from 'react';
import { AlertTriangle, CheckCircle, Send } from 'lucide-react';
import { Language } from '../lib/translation';

interface FooterProps {
  language?: Language;
  onSelectCategory: (cat: string) => void;
  onOpenSupplierPortal: () => void;
  onOpenProposedArchitecture?: () => void;
  onOpenProjectEvaluation?: () => void;
  onOpenGovernanceConsole?: () => void;
  onReportFiled?: (text: string) => void;
}

export default function Footer({
  language = 'vi',
  onSelectCategory,
  onOpenSupplierPortal,
  onOpenProposedArchitecture,
  onOpenProjectEvaluation,
  onOpenGovernanceConsole,
  onReportFiled,
}: FooterProps) {
  const isVi = language === 'vi';
  const [reportText, setReportText] = useState('');
  const [reportSubject, setReportSubject] = useState('');
  const [isReportOpen, setIsReportOpen] = useState(false);
  const [isReportSuccess, setIsReportSuccess] = useState(false);

  const handleReportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reportText.trim() || !reportSubject.trim()) return;
    onReportFiled?.(`Báo cáo tuyên bố đáng nghi: ${reportSubject}. Nội dung: ${reportText}`);
    setIsReportSuccess(true);
    setTimeout(() => {
      setIsReportSuccess(false);
      setReportText('');
      setReportSubject('');
      setIsReportOpen(false);
    }, 2500);
  };

  const categories = [
    ['fresh-fruits', isVi ? 'Trái cây tươi' : 'Fresh fruits'],
    ['viet-fruits', isVi ? 'Trái cây Việt' : 'Vietnamese fruits'],
    ['organic', isVi ? 'Thực phẩm hữu cơ' : 'Organic food'],
    ['vegetables', isVi ? 'Rau và nấm' : 'Vegetables and mushrooms'],
    ['meats', isVi ? 'Thịt và hải sản' : 'Meat and seafood'],
  ];

  return (
    <footer className="bg-white border-t border-gray-200 pt-14 pb-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-5 mb-12">
          <div className="lg:col-span-2 space-y-4">
            <div className="text-xl font-black tracking-tight uppercase">
              <span className="text-[#16A34A]">Green</span>
              <span className="text-[#064E3B]">Chain</span>
              <span className="text-[#F4B400] ml-1">Market</span>
            </div>
            <p className="text-xs text-gray-500 leading-relaxed max-w-sm">
              {isVi
                ? 'Sàn thương mại nông sản sạch, giúp người mua xem sản phẩm, tuyên bố của nhà cung cấp, bằng chứng đi kèm và lịch sử hồ sơ.'
                : 'A clean-food marketplace showing products, supplier claims, attached evidence, and record history.'}
            </p>
            <div className="bg-orange-50 border border-orange-100 p-3 rounded-lg">
              <p className="text-[11px] text-amber-900 leading-snug font-medium italic">
                {isVi
                  ? 'GreenChain hiển thị tuyên bố và bằng chứng của nhà cung cấp. Nền tảng không cam kết sự thật tuyệt đối.'
                  : 'GreenChain presents supplier claims and evidence. The platform does not guarantee absolute truth.'}
              </p>
            </div>
          </div>

          <div>
            <h4 className="font-extrabold text-xs text-gray-900 uppercase tracking-wide mb-4">
              {isVi ? 'Danh mục mua sắm' : 'Shopping categories'}
            </h4>
            <ul className="space-y-2 text-xs">
              {categories.map(([key, label]) => (
                <li key={key}>
                  <button onClick={() => onSelectCategory(key)} className="text-gray-500 hover:text-[#16A34A] font-medium text-left">
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-extrabold text-xs text-gray-900 uppercase tracking-wide mb-4">
              {isVi ? 'Hỗ trợ khách hàng' : 'Customer support'}
            </h4>
            <ul className="space-y-2 text-xs">
              <li><span className="text-gray-500 font-medium">{isVi ? 'Trung tâm hỗ trợ' : 'Help center'}</span></li>
              <li><span className="text-gray-500 font-medium">{isVi ? 'Câu hỏi về giao trong ngày' : 'Same-day delivery FAQ'}</span></li>
              <li><span className="text-gray-500 font-medium">{isVi ? 'Chính sách đổi trả hàng tươi' : 'Fresh food refund policy'}</span></li>
              <li>
                <button onClick={() => setIsReportOpen(true)} className="text-red-600 hover:text-red-800 font-bold text-left flex items-center gap-1.5">
                  <AlertTriangle className="h-3.5 w-3.5" />
                  <span>{isVi ? 'Báo cáo tuyên bố đáng nghi' : 'Report suspicious claim'}</span>
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-extrabold text-xs text-gray-900 uppercase tracking-wide mb-4">
              {isVi ? 'Nhà cung cấp và quản trị' : 'Supplier and governance'}
            </h4>
            <ul className="space-y-3 text-xs">
              <li>
                <button onClick={onOpenSupplierPortal} className="text-[#064E3B] hover:text-[#16A34A] font-bold text-left">
                  {isVi ? 'Khu nhà cung cấp đăng lô' : 'Supplier portal'}
                </button>
                <p className="text-[10px] text-gray-400 mt-0.5">
                  {isVi ? 'Đăng lô hàng, đính kèm bằng chứng và ghi nhận chỉnh sửa.' : 'Publish batches, attach evidence, and log corrections.'}
                </p>
              </li>
              <li>
                <a
                  href="#governance"
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenGovernanceConsole?.();
                  }}
                  className="text-[#064E3B] hover:text-[#16A34A] font-bold block"
                >
                  {isVi ? 'Quản trị nền tảng' : 'Admin governance'}
                </a>
              </li>
              <li><button onClick={onOpenProposedArchitecture} className="text-[#064E3B] hover:text-[#16A34A] font-bold text-left">{isVi ? 'Mô hình hệ thống' : 'System model'}</button></li>
              <li><button onClick={onOpenProjectEvaluation} className="text-[#064E3B] hover:text-[#16A34A] font-bold text-left">{isVi ? 'Đánh giá dự án' : 'Project evaluation'}</button></li>
              <li><span className="text-gray-500 font-medium">{isVi ? 'Yêu cầu bằng chứng' : 'Evidence requirements'}</span></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-100 pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] text-gray-400 font-bold uppercase tracking-wide gap-4">
          <div>GreenChain Market Co. © 2026. {isVi ? 'Bảo lưu mọi quyền.' : 'All rights reserved.'}</div>
          <div className="flex flex-wrap gap-5 justify-center">
            <span>{isVi ? 'Phiên bản nền tảng v2.5' : 'Platform version v2.5'}</span>
            <span>{isVi ? 'Quyền riêng tư' : 'Privacy policy'}</span>
            <span>{isVi ? 'Điều khoản' : 'Terms of service'}</span>
            <span className="text-[#064E3B]">{isVi ? 'Trạng thái: đang hoạt động' : 'Status: active'}</span>
          </div>
        </div>
      </div>

      {isReportOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
          <div className="bg-white rounded-lg max-w-md w-full p-6 shadow-2xl border border-gray-200">
            <h3 className="text-lg font-black uppercase text-red-600 flex items-center gap-2 mb-2">
              <AlertTriangle className="h-5 w-5" />
              {isVi ? 'Báo cáo tuyên bố đáng nghi' : 'Report suspicious claim'}
            </h3>
            <p className="text-xs text-gray-500 mb-4">
              {isVi
                ? 'Gửi chi tiết nếu bạn thấy chứng từ, tuyên bố chất lượng hoặc thông tin nhà cung cấp có dấu hiệu không nhất quán.'
                : 'Submit details if a certificate, quality claim, or supplier statement looks inconsistent.'}
            </p>

            {isReportSuccess ? (
              <div className="p-8 text-center space-y-3">
                <CheckCircle className="h-12 w-12 text-green-500 mx-auto" />
                <p className="font-bold text-gray-900 text-sm">{isVi ? 'Báo cáo đã được ghi nhận' : 'Report registered'}</p>
                <p className="text-xs text-gray-400">{isVi ? 'Bộ phận phụ trách sẽ xem xét trong vòng 24 giờ.' : 'Our team will review it within 24 hours.'}</p>
              </div>
            ) : (
              <form onSubmit={handleReportSubmit} className="space-y-4 text-xs">
                <label className="block">
                  <span className="block text-gray-700 font-bold mb-1 uppercase text-[10px]">{isVi ? 'Chủ đề' : 'Subject'}</span>
                  <input
                    required
                    value={reportSubject}
                    onChange={(e) => setReportSubject(e.target.value)}
                    placeholder={isVi ? 'Ví dụ: hồ sơ lô xoài Đồng Tháp' : 'e.g., Dong Thap mango batch claim'}
                    className="w-full p-2.5 rounded-lg border border-gray-300 text-gray-900"
                  />
                </label>
                <label className="block">
                  <span className="block text-gray-700 font-bold mb-1 uppercase text-[10px]">{isVi ? 'Chi tiết vấn đề' : 'Details'}</span>
                  <textarea
                    required
                    rows={4}
                    value={reportText}
                    onChange={(e) => setReportText(e.target.value)}
                    placeholder={isVi ? 'Nhập mã lô, ngày quan sát, chứng từ hoặc điểm bạn thấy không khớp...' : 'Provide batch details, dates, documents, or the inconsistency you noticed...'}
                    className="w-full p-2.5 rounded-lg border border-gray-300 text-gray-900 text-xs"
                  />
                </label>
                <div className="flex justify-end gap-3 font-bold">
                  <button type="button" onClick={() => setIsReportOpen(false)} className="px-4 py-2 text-xs text-gray-500 hover:text-gray-700">
                    {isVi ? 'Hủy' : 'Cancel'}
                  </button>
                  <button type="submit" className="bg-red-600 hover:bg-red-700 text-white text-xs px-5 py-2.5 rounded-lg flex items-center gap-1.5">
                    <Send className="h-3.5 w-3.5" />
                    <span>{isVi ? 'Gửi báo cáo' : 'Submit report'}</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </footer>
  );
}
