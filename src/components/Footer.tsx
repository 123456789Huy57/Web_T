import React from 'react';
import { AlertTriangle } from 'lucide-react';
import { Language } from '../lib/translation';

interface FooterProps {
  language?: Language;
  onSelectCategory: (cat: string) => void;
  onOpenSupplierPortal: () => void;
  onOpenProposedArchitecture?: () => void;
  onOpenProjectEvaluation?: () => void;
  onOpenGovernanceConsole?: () => void;
  onReport: () => void;
}

export default function Footer({
  language = 'vi',
  onSelectCategory,
  onOpenSupplierPortal,
  onOpenProposedArchitecture,
  onOpenProjectEvaluation,
  onOpenGovernanceConsole,
  onReport,
}: FooterProps) {
  const isVi = language === 'vi';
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
            <p className="text-xs text-gray-600 leading-relaxed max-w-sm">
              {isVi
                ? 'Sàn thương mại nông sản sạch, giúp người mua xem sản phẩm, tuyên bố của nhà cung cấp, bằng chứng đi kèm và lịch sử hồ sơ.'
                : 'A clean-food marketplace showing products, supplier claims, attached evidence, and record history.'}
            </p>
            <div className="bg-orange-50 border border-orange-100 p-3 rounded-lg">
              <p className="text-xs text-amber-900 leading-snug font-medium ">
                {isVi
                  ? 'GreenChain hiển thị tuyên bố và bằng chứng của nhà cung cấp. Nền tảng không cam kết sự thật tuyệt đối.'
                  : 'GreenChain presents supplier claims and evidence. The platform does not guarantee absolute truth.'}
              </p>
            </div>
          </div>

          <div>
            <h2 className="font-extrabold text-xs text-gray-900 mb-4">
              {isVi ? 'Danh mục mua sắm' : 'Shopping categories'}
            </h2>
            <ul className="space-y-2 text-xs">
              {categories.map(([key, label]) => (
                <li key={key}>
                  <button onClick={() => onSelectCategory(key)} className="text-gray-600 hover:text-[#15803D] font-medium text-left">
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-extrabold text-xs text-gray-900 mb-4">
              {isVi ? 'Hỗ trợ khách hàng' : 'Customer support'}
            </h2>
            <ul className="space-y-2 text-xs">
              <li><span className="text-gray-600 font-medium">{isVi ? 'Trung tâm hỗ trợ' : 'Help center'}</span></li>
              <li><span className="text-gray-600 font-medium">{isVi ? 'Câu hỏi về giao trong ngày' : 'Same-day delivery FAQ'}</span></li>
              <li><span className="text-gray-600 font-medium">{isVi ? 'Chính sách đổi trả hàng tươi' : 'Fresh food refund policy'}</span></li>
              <li>
                <button onClick={onReport} className="text-red-700 hover:text-red-800 font-bold text-left flex items-center gap-1.5">
                  <AlertTriangle className="h-3.5 w-3.5" />
                  <span>{isVi ? 'Báo cáo tuyên bố đáng nghi' : 'Report suspicious claim'}</span>
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-extrabold text-xs text-gray-900 mb-4">
              {isVi ? 'Nhà cung cấp và quản trị' : 'Supplier and governance'}
            </h2>
            <ul className="space-y-3 text-xs">
              <li>
                <button onClick={onOpenSupplierPortal} className="text-[#064E3B] hover:text-[#15803D] font-bold text-left">
                  {isVi ? 'Khu nhà cung cấp đăng lô' : 'Supplier portal'}
                </button>
                <p className="text-xs text-gray-600 mt-0.5">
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
                  className="text-[#064E3B] hover:text-[#15803D] font-bold block"
                >
                  {isVi ? 'Quản trị nền tảng' : 'Admin governance'}
                </a>
              </li>
              <li><button onClick={onOpenProposedArchitecture} className="text-[#064E3B] hover:text-[#15803D] font-bold text-left">{isVi ? 'Mô hình hệ thống' : 'System model'}</button></li>
              <li><button onClick={onOpenProjectEvaluation} className="text-[#064E3B] hover:text-[#15803D] font-bold text-left">{isVi ? 'Đánh giá dự án' : 'Project evaluation'}</button></li>
              <li><span className="text-gray-600 font-medium">{isVi ? 'Yêu cầu bằng chứng' : 'Evidence requirements'}</span></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-100 pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-600 font-bold gap-4">
          <div>GreenChain Market Co. © 2026. {isVi ? 'Bảo lưu mọi quyền.' : 'All rights reserved.'}</div>
          <div className="flex flex-wrap gap-5 justify-center">
            <span>{isVi ? 'Phiên bản nền tảng v2.5' : 'Platform version v2.5'}</span>
            <span>{isVi ? 'Quyền riêng tư' : 'Privacy policy'}</span>
            <span>{isVi ? 'Điều khoản' : 'Terms of service'}</span>
            <span className="text-[#064E3B]">{isVi ? 'Trạng thái: đang hoạt động' : 'Status: active'}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
