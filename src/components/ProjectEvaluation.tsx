import React, { useState } from 'react';
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { CheckCircle } from 'lucide-react';
import MarketImage from './MarketImage';

interface ProjectEvaluationProps {
  onBack: () => void;
}

export default function ProjectEvaluation({ onBack }: ProjectEvaluationProps) {
  const [activeTab, setActiveTab] = useState<'compare' | 'survey' | 'simulator'>('compare');
  const [selectedDesign, setSelectedDesign] = useState<'A' | 'B' | 'C'>('C');
  const [ratings, setRatings] = useState({
    transparency: 5,
    trust: 4,
    limitationUnderstanding: 5,
    riskPerception: 2,
  });
  const [hasVoted, setHasVoted] = useState(false);

  const surveyData = [
    { name: 'Minh bạch', A: 28, B: 64, C: 92 },
    { name: 'Tin tưởng', A: 34, B: 58, C: 88 },
    { name: 'Cảm nhận rủi ro', A: 82, B: 45, C: 18 },
    { name: 'Ý định mua', A: 40, B: 68, C: 85 },
    { name: 'Hiểu giới hạn', A: 12, B: 30, C: 95 },
    { name: 'Quá tải thông tin', A: 15, B: 38, C: 48 },
  ];

  const designCopy = {
    A: {
      tag: 'Thiết kế A',
      label: 'Dễ gây hiểu nhầm',
      title: 'Nhãn “được duyệt” chung chung',
      desc: 'Chỉ dùng một nhãn quảng cáo kiểu “an toàn” hoặc “sạch”, không cho biết bằng chứng nào đi kèm.',
      conclusion: 'Nhãn tiếp thị đơn lẻ tạo cảm giác nhanh nhưng không giúp người mua biết ai chịu trách nhiệm.',
      color: 'rose',
    },
    B: {
      tag: 'Thiết kế B',
      label: 'Truy xuất truyền thống',
      title: 'QR + ảnh trang trại',
      desc: 'Có QR và hình ảnh vùng trồng, nhưng bằng chứng thường chung chung và không gắn rõ với lô đang bán.',
      conclusion: 'Ảnh trang trại tạo thiện cảm, nhưng chưa đủ để làm rõ tuyên bố cụ thể của từng batch.',
      color: 'amber',
    },
    C: {
      tag: 'Thiết kế C',
      label: 'Mô hình GreenChain',
      title: 'Tóm tắt tuyên bố và bằng chứng',
      desc: 'Hiển thị tuyên bố, bằng chứng, cấp bằng chứng, mức bảo đảm, giới hạn và bên chịu trách nhiệm theo từng bước.',
      conclusion: 'Minh bạch tốt nhất đến từ việc nói rõ bằng chứng hỗ trợ điều gì và không chứng minh điều gì.',
      color: 'emerald',
    },
  } as const;

  const handleRatingChange = (field: keyof typeof ratings, val: number) => {
    setRatings((prev) => ({ ...prev, [field]: val }));
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 space-y-12 animate-fade-in font-sans">
      <header className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-gray-200 pb-6 gap-4">
        <div>
          <nav className="flex items-center gap-2 text-[10px] text-gray-400 uppercase mb-2">
            <button onClick={onBack} className="hover:text-[#064E3B] font-bold">Chợ</button>
            <span>/</span>
            <span className="text-[#064E3B] font-extrabold">Đánh giá dự án</span>
          </nav>
          <h2 className="text-2xl sm:text-3xl font-black text-[#064E3B] uppercase tracking-tight">Đánh giá nghiên cứu và demo</h2>
          <p className="text-xs sm:text-sm text-gray-500 max-w-2xl mt-1">
            So sánh các cách trình bày thông tin sản phẩm trong thương mại điện tử nông sản: nhãn quảng cáo, QR truyền thống và hồ sơ bằng chứng nhiều lớp.
          </p>
        </div>
        <button onClick={onBack} className="bg-[#064E3B] hover:bg-[#043327] text-white px-5 py-2.5 rounded-md text-xs font-black uppercase self-start sm:self-center">Quay lại chợ</button>
      </header>

      <nav className="flex flex-wrap border-b border-gray-200 text-xs font-black uppercase">
        {[
          ['compare', '1. So sánh thiết kế'],
          ['survey', '2. Khảo sát giả định'],
          ['simulator', '3. Mô phỏng đánh giá'],
        ].map(([key, label]) => (
          <button
            key={key}
            onClick={() => setActiveTab(key as typeof activeTab)}
            className={`px-5 py-3 border-b-2 transition-colors ${
              activeTab === key ? 'border-[#064E3B] text-[#064E3B]' : 'border-transparent text-gray-400 hover:text-gray-700'
            }`}
          >
            {label}
          </button>
        ))}
      </nav>

      {activeTab === 'compare' && (
        <section className="space-y-8">
          <div>
            <h3 className="text-lg font-black text-gray-900 uppercase">Ba cách trình bày minh bạch thực phẩm</h3>
            <p className="text-xs text-gray-500 max-w-2xl">Mục tiêu là kiểm tra cách người mua hiểu tuyên bố an toàn, nguồn gốc và bằng chứng đi kèm.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {(['A', 'B', 'C'] as const).map((key) => {
              const item = designCopy[key];
              const active = selectedDesign === key;
              const activeClass =
                key === 'A'
                  ? 'border-rose-500 ring-2 ring-rose-100 bg-rose-50/20'
                  : key === 'B'
                    ? 'border-amber-500 ring-2 ring-amber-100 bg-amber-50/20'
                    : 'border-[#16A34A] ring-2 ring-emerald-100 bg-emerald-50/20';
              return (
                <button
                  key={key}
                  onClick={() => setSelectedDesign(key)}
                  className={`border p-4 rounded-lg text-left transition-all ${active ? activeClass : 'border-gray-200 hover:border-gray-300'}`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-bold uppercase bg-gray-100 px-2 py-0.5 rounded">{item.tag}</span>
                    <span className="text-xs text-gray-400">{item.label}</span>
                  </div>
                  <h4 className="text-sm font-extrabold text-gray-900 uppercase">{item.title}</h4>
                  <p className="text-xs text-gray-500 mt-1">{item.desc}</p>
                </button>
              );
            })}
          </div>

          <div className="bg-white border border-gray-100 rounded-lg p-6 sm:p-8 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-5 flex justify-center items-center bg-[#FFF7ED]/30 rounded-lg p-6 border border-orange-100/40">
              <div className="bg-white rounded-lg border border-[#064E3B]/20 shadow-xl p-5 w-full max-w-[320px] space-y-3">
                <div className="flex items-center justify-between border-b border-gray-100 pb-2">
                  <h5 className="font-black text-xs text-[#064E3B] uppercase">
                    {selectedDesign === 'C' ? 'Hồ sơ bằng chứng' : selectedDesign === 'B' ? 'QR truy xuất' : 'Nhãn quảng cáo'}
                  </h5>
                  <span className="bg-emerald-100 text-emerald-800 text-[8px] font-black px-1.5 py-0.5 rounded uppercase">
                    {selectedDesign === 'C' ? 'Gắn với lô' : 'Tóm tắt'}
                  </span>
                </div>
                {selectedDesign === 'C' ? (
                  <div className="space-y-2">
                    {['Thu hoạch: bằng chứng theo lô', 'Kiểm nghiệm: bằng chứng theo lô'].map((row) => (
                      <div key={row} className="flex items-start gap-1.5 bg-gray-50 p-2 rounded-md">
                        <CheckCircle className="h-3 w-3 text-[#16A34A] shrink-0 mt-0.5" />
                        <p className="text-[10px] font-bold text-gray-700">{row}</p>
                      </div>
                    ))}
                    <div className="bg-emerald-50 text-emerald-900 p-2 rounded-md text-[10px] leading-normal">
                      Bằng chứng hỗ trợ thời gian và địa điểm thu hoạch, nhưng không chứng minh sản phẩm hữu cơ.
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2 text-xs text-gray-600">
                    <MarketImage
                      src="https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&w=320&q=80"
                      alt="xoài"
                      fallbackLabel="Xoài Đồng Tháp"
                      className="h-36 w-full object-cover rounded-md"
                      tone="produce"
                    />
                    <p>{selectedDesign === 'B' ? 'Có ảnh trang trại và QR, nhưng thiếu liên kết rõ với từng lô hàng.' : 'Nhãn nhìn nhanh nhưng không có bằng chứng cụ thể để đối chiếu.'}</p>
                  </div>
                )}
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div>
                <span className="text-[10px] font-black text-gray-400 uppercase">Phân tích so sánh</span>
                <h4 className="text-xl font-black text-[#064E3B] uppercase">Thiết kế {selectedDesign}: điểm chính</h4>
              </div>
              <div className="space-y-4 text-xs text-gray-600">
                <p>{designCopy[selectedDesign].desc}</p>
                <ul className="space-y-2 font-medium">
                  <li>Độ minh bạch: {selectedDesign === 'C' ? 'cao vì có tuyên bố và bằng chứng theo từng bước.' : 'chưa đủ vì thông tin không gắn chặt với lô hàng.'}</li>
                  <li>Rủi ro hiểu nhầm: {selectedDesign === 'C' ? 'thấp hơn vì có nêu giới hạn bằng chứng.' : 'cao hơn vì người mua dễ hiểu nhãn hoặc ảnh như một lời bảo đảm.'}</li>
                  <li>Khả năng dùng trong báo cáo: {selectedDesign === 'C' ? 'phù hợp nhất cho demo GreenChain.' : 'chỉ nên dùng làm đối chứng.'}</li>
                </ul>
                <div className="bg-emerald-50 border border-emerald-100 p-4 rounded-lg text-emerald-900">
                  <strong>Kết luận:</strong> {designCopy[selectedDesign].conclusion}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {activeTab === 'survey' && (
        <section className="space-y-8">
          <div>
            <h3 className="text-lg font-black text-gray-900 uppercase">Khảo sát giả định</h3>
            <p className="text-xs text-gray-500 max-w-2xl">Chưa có khảo sát thật. Các cột dưới đây là số giả định, dùng để trình bày cách so sánh ba thiết kế trên thang 0-100.</p>
          </div>
          <div className="bg-white border border-gray-100 rounded-lg p-6 shadow-sm space-y-6">
            <div className="h-80 w-full text-xs">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={surveyData} margin={{ top: 20, right: 30, left: 10, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="name" stroke="#6B7280" />
                  <YAxis domain={[0, 100]} stroke="#6B7280" />
                  <Tooltip cursor={{ fill: '#FFF7ED', opacity: 0.5 }} />
                  <Legend verticalAlign="top" height={36} />
                  <Bar dataKey="A" name="A: Nhãn chung chung" fill="#F43F5E" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="B" name="B: QR + ảnh" fill="#F59E0B" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="C" name="C: Hồ sơ GreenChain" fill="#064E3B" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-gray-100 text-xs">
              <div><h5 className="font-extrabold text-[#064E3B] uppercase">Giả thuyết 1: cảm nhận rủi ro</h5><p className="text-gray-500 leading-relaxed mt-2">Khi bằng chứng được nêu rõ, người mua ít phải đoán hơn.</p></div>
              <div><h5 className="font-extrabold text-[#064E3B] uppercase">Giả thuyết 2: độ tin cậy</h5><p className="text-gray-500 leading-relaxed mt-2">Nêu rõ giới hạn của bằng chứng đáng tin hơn một lời cam kết tuyệt đối.</p></div>
              <div><h5 className="font-extrabold text-[#064E3B] uppercase">Giả thuyết 3: lượng thông tin</h5><p className="text-gray-500 leading-relaxed mt-2">Để tóm tắt 5 bước ở ngoài và chi tiết trong hồ sơ thì người mua không bị rối.</p></div>
            </div>
          </div>
        </section>
      )}

      {activeTab === 'simulator' && (
        <section className="space-y-8">
          <div>
            <h3 className="text-lg font-black text-gray-900 uppercase">Mô phỏng đánh giá người mua</h3>
            <p className="text-xs text-gray-500 max-w-2xl">Điều chỉnh các mức đánh giá để xem chỉ số ý định mua mô phỏng.</p>
          </div>
          <div className="bg-white border border-gray-100 rounded-lg p-6 sm:p-8 shadow-sm grid grid-cols-1 lg:grid-cols-2 gap-8">
            <form onSubmit={(e) => { e.preventDefault(); setHasVoted(true); }} className="space-y-5">
              <h4 className="text-sm font-black text-gray-900 uppercase">Đánh giá thiết kế</h4>
              {[
                ['transparency', 'Mức độ minh bạch', 'Nguồn gốc và hồ sơ lô hàng có rõ không?'],
                ['trust', 'Mức độ tin tưởng', 'Bạn có sẵn sàng mua cho gia đình không?'],
                ['limitationUnderstanding', 'Hiểu giới hạn bằng chứng', 'Bạn có hiểu bằng chứng không chứng minh điều gì không?'],
                ['riskPerception', 'Cảm nhận rủi ro thực phẩm', '1 là thấp, 5 là cao.'],
              ].map(([field, label, hint]) => (
                <div key={field} className="space-y-1">
                  <label className="block text-xs font-bold text-gray-700 uppercase">{label}</label>
                  <p className="text-[10px] text-gray-400">{hint}</p>
                  <div className="flex gap-1.5">
                    {[1, 2, 3, 4, 5].map((v) => (
                      <button
                        type="button"
                        key={v}
                        onClick={() => handleRatingChange(field as keyof typeof ratings, v)}
                        className={`p-2 rounded-md text-xs font-bold w-10 h-10 ${ratings[field as keyof typeof ratings] === v ? 'bg-[#064E3B] text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
                      >
                        {v}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
              <button type="submit" className="w-full bg-[#16A34A] hover:bg-green-700 text-white font-black text-xs uppercase py-3 rounded-md">Tính chỉ số mô phỏng</button>
            </form>

            <div className="bg-[#FFF7ED]/40 border border-orange-100 rounded-lg p-6 flex flex-col justify-between">
              <div className="space-y-4">
                <h4 className="text-sm font-black text-gray-900 uppercase">Chỉ số người mua mô phỏng</h4>
                {hasVoted ? (
                  <div className="space-y-4 text-xs">
                    <div className="p-4 bg-emerald-50 border border-emerald-100 rounded-lg space-y-2">
                      <p className="font-extrabold text-[#064E3B] uppercase text-[10px]">Tóm tắt dự đoán</p>
                      <p className="text-gray-700 leading-normal">
                        Với các mức vừa chọn, ý định mua mô phỏng đạt <strong>{ratings.trust * 18 + ratings.transparency * 4}%</strong>.
                      </p>
                      <p className="text-gray-600 leading-normal">
                        Mức hiểu giới hạn {ratings.limitationUnderstanding}/5 giúp giảm khả năng hiểu nhầm về bằng chứng.
                      </p>
                    </div>
                    <button type="button" onClick={() => setHasVoted(false)} className="text-xs font-bold text-orange-600 hover:underline">Đặt lại mô phỏng</button>
                  </div>
                ) : (
                  <div className="text-xs text-gray-500 space-y-4 leading-relaxed">
                    <p>Chọn điểm ở bên trái để tính thử phản ứng người mua.</p>
                    <div className="border border-dashed border-gray-200 rounded-lg p-4 text-center"><p className="italic">Đang chờ tham số mô phỏng...</p></div>
                  </div>
                )}
              </div>
              <div className="border-t border-gray-100 pt-4 text-[10px] text-gray-400 space-y-1">
                <p>Công thức minh họa: tin tưởng x 18 + minh bạch x 4</p>
                <p>Không phải mô hình dự đoán đã kiểm chứng.</p>
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
