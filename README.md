# GreenChain Market

Giao diện sàn nông sản sạch. Mỗi lô hàng có một hồ sơ cho biết nhà cung cấp tuyên bố gì, bằng chứng nào đi kèm, bằng chứng đó không chứng minh được điều gì và ai chịu trách nhiệm.

Bài làm cho học phần phát triển web kinh doanh, 07/2026. Đây là bản frontend, chạy bằng dữ liệu mô phỏng, chưa có backend.

![Hồ sơ lô xoài, bước vận chuyển](docs/images/ho-so-lo-hang.jpg)

## Vấn đề

Nhãn "sạch" hay "an toàn" trên sàn không cho người mua biết dựa vào đâu. GreenChain không tự nhận là xác thực được sự thật. Sàn chỉ cho thấy ai tuyên bố, dựa vào bằng chứng nào, và hồ sơ đã bị sửa ra sao.

## Các quy tắc chính

- Mỗi tuyên bố phải có bằng chứng, giới hạn của bằng chứng và bên chịu trách nhiệm.
- Bằng chứng có 4 cấp: chứng nhận hoặc kiểm nghiệm độc lập (1), mẫu đất nước (2), ảnh có vị trí (3), nhà cung cấp tự khai (4).
- Khi sửa giá hoặc tồn kho sau khi đăng, nhà cung cấp phải ghi lý do. Giá trị cũ vẫn nằm trong lịch sử.
- Khi có khiếu nại, sản phẩm chuyển sang trạng thái "Đang rà soát" và nhật ký ghi thêm một dòng.

## Màn hình

| Vai trò | Làm được gì |
|---|---|
| Người mua | Lọc theo cấp bằng chứng và trạng thái hồ sơ, xem hồ sơ lô, quét QR, đặt hàng, báo cáo nghi vấn |
| Nhà cung cấp | Đăng lô kèm tuyên bố và bằng chứng, sửa có lưu lịch sử |
| Quản trị | Xem nhật ký, ghi nhận khiếu nại và chỉnh sửa, xem điểm trách nhiệm của nhà cung cấp |

![Bảng quản trị và khiếu nại](docs/images/quan-tri-khieu-nai.jpg)

Ảnh sản phẩm lấy từ Unsplash. Ảnh chụp ở trên làm trong môi trường không có mạng ngoài nên hiện khung thay thế.

## Chạy thử

Cần Node.js 20 trở lên.

```bash
npm install
npm run dev
```

- Trang chủ: http://localhost:3000
- Hồ sơ lô thí điểm: http://localhost:3000/#/traceability/BATCH-MANGO-20260615-001
- Quản trị: http://localhost:3000/#governance

Kiểm tra kiểu và build:

```bash
npm run lint
npm run build
```

## Giới hạn

- Chỉ lô xoài thí điểm có hồ sơ đầy đủ 5 bước. Nội dung hồ sơ và bảng quản trị mới có tiếng Việt.
- Dữ liệu nằm trong bộ nhớ trình duyệt, tải lại trang là mất.
- Mã dấu vân tay hồ sơ là chuỗi mẫu. Dự án chưa kết nối blockchain.
- Biểu đồ ở mục "Đánh giá dự án" dùng số giả định, chưa phải kết quả khảo sát.

## Công nghệ

React 19, TypeScript, Vite, Tailwind CSS v4, Recharts, qrcode.react. Mã nguồn chính nằm ở `src/App.tsx` (trạng thái và điều hướng), `src/data.ts` (dữ liệu mô phỏng) và `src/components/`.
