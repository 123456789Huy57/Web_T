import React, { useState } from 'react';
import { ArrowRight, Award, CheckCircle2, ClipboardList, Database, FileText, Info, Key, Lock, MapPin, Server } from 'lucide-react';

interface ProposedArchitectureProps {
  onBack: () => void;
}

export default function ProposedArchitecture({ onBack }: ProposedArchitectureProps) {
  const [activeStep, setActiveStep] = useState<number | null>(null);

  const steps = [
    {
      id: 1,
      title: 'Tạo lô hàng',
      actor: 'Nhà cung cấp',
      desc: 'Nhà cung cấp đăng ký một lô thu hoạch thật với mã lô, thời gian, khối lượng và vùng trồng.',
      icon: Database,
      color: 'border-emerald-500 text-emerald-700 bg-emerald-50',
    },
    {
      id: 2,
      title: 'Nhập tuyên bố',
      actor: 'Nhà cung cấp',
      desc: 'Nhà cung cấp khai báo các tuyên bố cụ thể như ngày thu hoạch, vùng trồng, quy trình sơ chế hoặc kiểm nghiệm.',
      icon: ClipboardList,
      color: 'border-teal-500 text-teal-700 bg-teal-50',
    },
    {
      id: 3,
      title: 'Tải bằng chứng',
      actor: 'Nhà cung cấp',
      desc: 'Đính kèm ảnh, nhật ký thu hoạch, phiếu cân, biên bản kiểm tra, chứng từ kho hoặc tệp kiểm nghiệm.',
      icon: FileText,
      color: 'border-cyan-500 text-cyan-700 bg-cyan-50',
    },
    {
      id: 4,
      title: 'Xếp hạng bằng chứng',
      actor: 'GreenChain Engine',
      desc: 'Hệ thống phân loại Evidence Level, Evidence Assurance và mức độ khớp giữa tuyên bố với bằng chứng.',
      icon: Award,
      color: 'border-amber-500 text-amber-700 bg-amber-50',
    },
    {
      id: 5,
      title: 'Kiểm tra siêu dữ liệu',
      actor: 'Metadata Engine',
      desc: 'Đọc thời gian, vị trí và thông tin tệp để so sánh với tuyên bố mà nhà cung cấp đã công bố.',
      icon: MapPin,
      color: 'border-indigo-500 text-indigo-700 bg-indigo-50',
    },
    {
      id: 6,
      title: 'Tạo dấu vân tay hồ sơ',
      actor: 'Security Engine',
      desc: 'Tạo mã SHA-256 cho ảnh chụp trạng thái đã công bố của lô hàng, tuyên bố và bằng chứng.',
      icon: Key,
      color: 'border-violet-500 text-violet-700 bg-violet-50',
    },
    {
      id: 7,
      title: 'Neo hồ sơ',
      actor: 'Integrity Interface',
      desc: 'Neo mã lô, thời điểm công bố và dấu vân tay hồ sơ vào lớp sổ ghi nhận được đề xuất.',
      icon: Lock,
      color: 'border-rose-500 text-rose-700 bg-rose-50',
    },
    {
      id: 8,
      title: 'Người mua kiểm tra',
      actor: 'Giao diện mua hàng',
      desc: 'Người mua mở hồ sơ QR để xem tuyên bố, bằng chứng, giới hạn và trạng thái toàn vẹn hồ sơ.',
      icon: CheckCircle2,
      color: 'border-green-600 text-green-700 bg-green-50',
    },
  ];

  const cards = [
    ['Cơ sở dữ liệu sản phẩm và lô hàng', 'PostgreSQL / Cloud SQL', 'Lưu sản phẩm, giá, tồn kho, vùng trồng, nhà cung cấp và quan hệ giữa lô hàng với tuyên bố.'],
    ['Kho tệp bằng chứng', 'Secure Cloud Bucket', 'Lưu PDF, ảnh vùng trồng, ảnh thu hoạch, phiếu cân, biên bản kho và tệp kiểm nghiệm.'],
    ['Bộ xếp hạng bằng chứng', 'Deterministic Evaluation Module', 'Phân loại bằng chứng theo Level 0-5, Assurance A0-A5 và Claim-Evidence Fit.'],
    ['Dịch vụ kiểm tra siêu dữ liệu', 'ExifParser / GPS Check', 'Đọc siêu dữ liệu từ ảnh hoặc tệp để phát hiện điểm không khớp với thời gian và địa điểm khai báo.'],
    ['Bộ tạo dấu vân tay hồ sơ', 'SHA-256', 'Tạo một mã đại diện cho đúng trạng thái hồ sơ tại thời điểm công bố.'],
    ['Lớp Record Integrity', 'Permissioned Ledger Concept', 'Lưu dấu vân tay, batch ID, timestamp và record ID để phát hiện chỉnh sửa sau công bố.'],
    ['Lịch sử chỉnh sửa', 'Versioned State Log', 'Bắt buộc lưu trường cũ, trường mới, lý do và người thực hiện khi hồ sơ bị sửa.'],
    ['Quy trình khiếu nại', 'Platform Governance Portal', 'Cho phép đánh dấu lô hàng đang rà soát, yêu cầu bổ sung bằng chứng hoặc xử lý khiếu nại từ người mua.'],
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 space-y-12 animate-fade-in font-sans">
      <header className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-gray-200 pb-6 gap-4">
        <div>
          <nav className="flex items-center gap-2 text-[10px] text-gray-400 uppercase mb-2">
            <button onClick={onBack} className="hover:text-[#064E3B] font-bold">Chợ</button>
            <span>/</span>
            <span className="text-[#064E3B] font-extrabold">Mô hình hệ thống</span>
          </nav>
          <h2 className="text-2xl sm:text-3xl font-black text-[#064E3B] uppercase tracking-tight">Mô hình toàn vẹn hồ sơ được đề xuất</h2>
          <p className="text-xs sm:text-sm text-gray-500 max-w-2xl mt-1">
            Cách GreenChain lưu sản phẩm, tuyên bố, bằng chứng và dấu vân tay hồ sơ để làm rõ trách nhiệm sau khi công bố.
          </p>
        </div>
        <button onClick={onBack} className="bg-[#064E3B] hover:bg-[#043327] text-white px-5 py-2.5 rounded-md text-xs font-black uppercase self-start sm:self-center">Quay lại chợ</button>
      </header>

      <section className="bg-amber-50 border border-amber-200 rounded-lg p-6 flex flex-col md:flex-row items-start gap-4">
        <div className="p-3 bg-amber-100 rounded-md text-[#F4B400] shrink-0">
          <Info className="h-6 w-6 text-amber-700" />
        </div>
        <div className="space-y-2">
          <h4 className="text-sm font-black uppercase text-amber-900">Phân biệt rõ: sự thật và trách nhiệm</h4>
          <p className="text-xs sm:text-sm text-amber-800 leading-relaxed">
            GreenChain Market <strong>không chứng minh sự thật tuyệt đối; nền tảng làm rõ ai chịu trách nhiệm.</strong> Record anchoring chỉ giúp phát hiện hồ sơ đã công bố có bị thay đổi sau đó hay không. Nếu nhà cung cấp tải lên một tệp giả ngay từ đầu, lớp toàn vẹn chỉ cho thấy tệp đó có bị sửa sau công bố không, chứ không chứng minh nội dung ban đầu là thật.
          </p>
        </div>
      </section>

      <section className="bg-white border border-gray-100 rounded-lg p-6 sm:p-8 shadow-sm space-y-6">
        <div>
          <span className="text-[10px] font-black text-[#16A34A] uppercase block mb-1">Luồng xử lý</span>
          <h3 className="text-lg font-black text-gray-900 uppercase">Vòng đời công bố hồ sơ truy xuất</h3>
          <p className="text-xs text-gray-500">Chọn từng bước để xem dữ liệu được tạo, kiểm tra và neo hồ sơ như thế nào.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-4">
          {steps.map((step, index) => {
            const Icon = step.icon;
            const isSelected = activeStep === index;
            return (
              <button
                type="button"
                key={step.id}
                onClick={() => setActiveStep(isSelected ? null : index)}
                className={`border rounded-lg p-4 text-left transition-all hover:shadow-md relative flex flex-col h-full ${
                  isSelected ? 'border-[#16A34A] ring-2 ring-emerald-100 bg-emerald-50/50' : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                {index < steps.length - 1 && <div className="absolute right-[-10px] top-1/2 -translate-y-1/2 z-10 hidden lg:block text-gray-300 pointer-events-none"><ArrowRight className="h-5 w-5" /></div>}
                <div className="flex items-center justify-between mb-3">
                  <div className={`p-2 rounded-md border ${step.color}`}><Icon className="h-4 w-4" /></div>
                  <span className="text-[10px] font-bold text-gray-400">0{step.id}</span>
                </div>
                <span className="text-[9px] font-black uppercase text-gray-400 block mb-0.5">{step.actor}</span>
                <h4 className="text-xs font-extrabold text-gray-900 uppercase mb-1">{step.title}</h4>
                <p className="text-[11px] text-gray-500 leading-relaxed line-clamp-2">{step.desc}</p>
                <div className="text-[10px] text-[#16A34A] font-bold uppercase mt-3 text-right">{isSelected ? 'Ẩn chi tiết' : 'Xem chi tiết'}</div>
              </button>
            );
          })}
        </div>

        {activeStep !== null && (
          <div className="bg-[#FFF7ED]/30 border border-orange-100 rounded-lg p-5 sm:p-6 animate-scale-in space-y-4">
            <h3 className="text-base font-black text-[#064E3B] uppercase">Chi tiết bước 0{steps[activeStep].id}: {steps[activeStep].title}</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs leading-relaxed text-gray-600">
              <div className="space-y-2">
                <p><strong>Bên thực hiện:</strong> {steps[activeStep].actor}</p>
                <p><strong>Thiết kế dữ liệu:</strong> {steps[activeStep].desc}</p>
                <p><strong>Đường đi dữ liệu:</strong> Dữ liệu JSON được ánh xạ với schema của từng lô để tránh gắn tuyên bố vào sai batch ID.</p>
              </div>
              <div className="space-y-2 bg-white/70 p-4 rounded-lg border border-orange-100/50 text-[11px] text-gray-500">
                <div className="flex items-center justify-between border-b border-gray-100 pb-1.5 mb-1.5 text-[10px] uppercase font-black text-gray-400">
                  <span>Telemetry mô phỏng</span>
                  <span className="text-emerald-600">Đang hoạt động</span>
                </div>
                <div>METHOD: <span className="text-[#064E3B] font-bold">POST /api/traceability/anchor</span></div>
                <div>PAYLOAD: batchId + actorRole + publishedAt</div>
                <div className="truncate">PREV_HASH: <span className="text-amber-600">8f793e82a92c30df2b7123aa12891d...</span></div>
              </div>
            </div>
          </div>
        )}
      </section>

      <section className="space-y-6">
        <div>
          <span className="text-[10px] font-black text-[#16A34A] uppercase block mb-1">Cấu phần hệ thống</span>
          <h3 className="text-xl font-black text-[#064E3B] uppercase">Các lớp chính trong GreenChain</h3>
          <p className="text-xs text-gray-500">Các khối này hỗ trợ thương mại điện tử trước, sau đó mới bổ sung trách nhiệm và toàn vẹn hồ sơ.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {cards.map(([title, tech, desc]) => (
            <div key={title} className="bg-white border border-gray-100 rounded-lg p-5 hover:shadow-md transition-shadow space-y-3">
              <div className="flex items-start justify-between gap-2">
                <h4 className="text-sm font-black text-gray-900 uppercase">{title}</h4>
                <span className="text-[9px] font-bold uppercase bg-emerald-50 text-emerald-800 px-2 py-0.5 rounded-md border border-emerald-100 shrink-0">{tech}</span>
              </div>
              <p className="text-xs text-gray-500 leading-relaxed">{desc}</p>
              <div className="pt-2 border-t border-gray-50 flex items-start gap-2 text-[11px] text-gray-600 bg-gray-50/50 p-2.5 rounded-md">
                <Server className="h-3.5 w-3.5 text-[#064E3B] shrink-0 mt-0.5" />
                <p className="font-medium">Vai trò: hỗ trợ mua bán, đối chiếu hồ sơ và xử lý trách nhiệm khi có chỉnh sửa hoặc khiếu nại.</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[#064E3B] text-white rounded-lg p-8 space-y-4">
        <span className="text-[10px] font-black text-emerald-300 uppercase block">Cơ chế phát hiện thay đổi</span>
        <h3 className="text-xl sm:text-2xl font-black uppercase">Cách phát hiện chỉnh sửa âm thầm sau công bố</h3>
        <p className="text-xs sm:text-sm text-emerald-100 leading-relaxed max-w-3xl">
          Khi một hồ sơ đã công bố bị sửa trực tiếp trong cơ sở dữ liệu, dấu vân tay tính lại sẽ không còn trùng với dấu đã neo. Hệ thống có thể chuyển trạng thái sản phẩm sang "Đang rà soát" và đưa hồ sơ vào hàng chờ quản trị.
        </p>
      </section>
    </div>
  );
}
