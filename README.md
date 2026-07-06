# GreenChain Market

GreenChain Market là giao diện web mô phỏng một sàn thương mại điện tử nông sản sạch. Dự án tập trung vào mua sắm sản phẩm và hiển thị minh bạch các tuyên bố của nhà cung cấp thông qua bằng chứng, mức bằng chứng, lịch sử chỉnh sửa và bên chịu trách nhiệm.

Triết lý chính của dự án:

> GreenChain Market không xác thực sự thật tuyệt đối; hệ thống giúp trách nhiệm giải trình trở nên rõ ràng hơn.

## Tính năng chính

- Trang chủ giới thiệu sản phẩm, danh mục, nhà cung cấp và mô hình minh bạch.
- Danh sách sản phẩm có bộ lọc, trạng thái bằng chứng và thao tác thêm vào giỏ hàng.
- Trang chi tiết sản phẩm thí điểm Đồng Tháp Mango.
- Hồ sơ truy xuất QR cho lô `BATCH-MANGO-20260615-001`.
- Giỏ hàng, thanh toán và lịch sử đơn hàng.
- Bảng quản lý nhà cung cấp để theo dõi lô hàng và gửi chỉnh sửa.
- Biểu mẫu gửi claim và evidence.
- Bảng quản trị nền tảng để xem trạng thái trách nhiệm, lịch sử kiểm tra và chất lượng bằng chứng.

## Sản phẩm thí điểm

- Sản phẩm: Đồng Tháp Mango
- Batch ID: `BATCH-MANGO-20260615-001`
- Nhà cung cấp: Green Farm
- Nguồn gốc: Đồng Tháp Farm Area A
- Giá: `69,000₫/kg`

Hồ sơ truy xuất chi tiết có tại:

```text
/traceability/BATCH-MANGO-20260615-001
```

## Công nghệ sử dụng

- React
- TypeScript
- Vite
- Tailwind CSS
- Lucide React
- Recharts

## Cách chạy dự án

Yêu cầu: cài Node.js phiên bản 20 trở lên.

1. Cài dependencies:

```bash
npm install
```

2. Chạy môi trường phát triển:

```bash
npm run dev
```

3. Mở trình duyệt tại:

```text
http://localhost:3000
```

## Lệnh kiểm tra và build

Kiểm tra TypeScript:

```bash
npm run lint
```

Build bản production:

```bash
npm run build
```

Xem thử bản build:

```bash
npm run preview
```

## Cấu trúc thư mục

```text
greenchain-market/
├── src/
│   ├── components/        # Component giao diện chính
│   ├── lib/               # Hàm hỗ trợ dịch và nội dung sản phẩm
│   ├── App.tsx            # Điều hướng và trạng thái chính của ứng dụng
│   ├── data.ts            # Dữ liệu mô phỏng cho sản phẩm, nhà cung cấp, bằng chứng
│   ├── main.tsx           # Điểm khởi chạy React
│   └── types.ts           # Kiểu dữ liệu TypeScript
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Ghi chú phạm vi

Đây là frontend demo phục vụ học phần phát triển web kinh doanh. Dữ liệu trong ứng dụng là dữ liệu mô phỏng để minh họa luồng mua sắm, truy xuất bằng chứng và quản trị trách nhiệm. Blockchain trong dự án chỉ được trình bày ở mức `Record Integrity`, dùng để mô tả khả năng phát hiện thay đổi của hồ sơ đã công bố, không dùng để khẳng định sản phẩm là đúng tuyệt đối.
