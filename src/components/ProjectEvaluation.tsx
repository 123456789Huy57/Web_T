import React from 'react';

interface ProjectEvaluationProps {
  onBack: () => void;
}

const DESIGNS = [
  { key: 'A', name: 'Nhãn chung', shows: 'Một nhãn “sạch” hoặc “an toàn”, không kèm bằng chứng.', risk: 'Người mua dễ hiểu nhãn là lời bảo đảm.' },
  { key: 'B', name: 'QR và ảnh trang trại', shows: 'Mã QR mở ra ảnh và địa chỉ vùng trồng.', risk: 'Ảnh không gắn với đúng lô đang bán.' },
  { key: 'C', name: 'Hồ sơ GreenChain', shows: 'Tuyên bố, bằng chứng, điều chưa chứng minh được và bên chịu trách nhiệm, theo từng bước của lô.', risk: 'Nhiều chữ hơn, người mua có thể bỏ qua.' },
];

/** Chưa có kết quả nào. Mức đạt là đề xuất. */
const TESTS = [
  {
    guess: 'Người xem bản C hiểu đúng bằng chứng nói được gì.',
    ask: '“Hồ sơ này có chứng minh xoài không có dư lượng thuốc không?”',
    measure: 'Tỷ lệ trả lời đúng là “không”, so giữa ba bản.',
    pass: 'Bản C cao hơn bản B ít nhất 20 điểm phần trăm.',
  },
  {
    guess: 'Người xem bản C tìm được ai chịu trách nhiệm.',
    ask: '“Nếu xoài hỏng khi vận chuyển, bạn liên hệ ai?”',
    measure: 'Tỷ lệ tìm đúng và thời gian tìm.',
    pass: 'Từ 80% người tìm đúng trong 60 giây.',
  },
  {
    guess: 'Thông tin thêm không làm người mua bỏ cuộc.',
    ask: 'Giao việc: chọn một loại xoài và thêm vào giỏ.',
    measure: 'Tỷ lệ làm xong, so giữa ba bản.',
    pass: 'Bản C không thấp hơn bản B quá 5 điểm phần trăm.',
  },
];

export default function ProjectEvaluation({ onBack }: ProjectEvaluationProps) {
  return (
    <div className="animate-rise mx-auto max-w-5xl space-y-10 px-4 py-10 sm:px-6 lg:px-8">
      <header className="border-b border-gray-200 pb-6">
        <button onClick={onBack} className="min-h-11 text-sm font-bold text-gray-600 hover:text-[#064E3B]">Quay lại chợ</button>
        <h1 className="mt-2 text-2xl font-black tracking-tight text-[#064E3B] sm:text-3xl">Kế hoạch thử với người mua</h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-gray-700">
          Chưa có khảo sát thật, nên trang này không có số kết quả. Dưới đây là ba bản thiết kế cần so, câu sẽ hỏi và mức coi là đạt. Các mức này là đề xuất ban đầu, sẽ chỉnh sau lần thử đầu tiên vì chưa có số nền.
        </p>
      </header>

      <section aria-labelledby="ba-ban">
        <h2 id="ba-ban" className="text-lg font-black text-gray-900">Ba bản cần so</h2>
        <dl className="mt-3 divide-y divide-gray-200 border-y border-gray-200">
          {DESIGNS.map((d) => (
            <div key={d.key} className="grid gap-1 py-4 sm:grid-cols-[12rem_1fr] sm:gap-6">
              <dt className="font-bold text-gray-900">{d.key}. {d.name}</dt>
              <dd className="text-sm leading-relaxed text-gray-700">{d.shows} <span className="block">Rủi ro: {d.risk}</span></dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="gia-thuyet">
        <h2 id="gia-thuyet" className="text-lg font-black text-gray-900">Giả thuyết và cách đo</h2>
        <ol className="mt-3 divide-y divide-gray-200 border-y border-gray-200">
          {TESTS.map((t, i) => (
            <li key={t.guess} className="py-5">
              <h3 className="font-bold text-gray-900">{i + 1}. {t.guess}</h3>
              <dl className="mt-2 grid gap-x-6 gap-y-1.5 text-sm leading-relaxed sm:grid-cols-[8rem_1fr]">
                {[['Câu hỏi', t.ask], ['Cách đo', t.measure], ['Coi là đạt', t.pass], ['Trạng thái', 'Chưa đo']].map(([label, value]) => (
                  <React.Fragment key={label}>
                    <dt className="text-gray-600">{label}</dt>
                    <dd className="text-gray-900 max-sm:mb-1.5">{value}</dd>
                  </React.Fragment>
                ))}
              </dl>
            </li>
          ))}
        </ol>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-gray-700">
          Mỗi người chỉ xem một bản để không so chéo. Với mẫu nhỏ, kết quả chỉ dùng để tìm chỗ khó hiểu, chưa đủ để nói bản nào bán tốt hơn.
        </p>
      </section>
    </div>
  );
}
