# GreenChain Market

Giao diện sàn nông sản sạch. Mỗi lô hàng có một hồ sơ cho biết nhà cung cấp tuyên bố gì, bằng chứng nào đi kèm, bằng chứng đó không chứng minh được điều gì và ai chịu trách nhiệm.

Bài làm cho học phần phát triển web kinh doanh, 07/2026. Đây là bản frontend, chạy bằng dữ liệu mô phỏng, chưa có backend.

![Hồ sơ lô xoài, bước thu hoạch: lần ghi 120 kg bị thay bằng 100 kg, dòng cũ vẫn còn](docs/images/ho-so-lo-hang.jpg)

## Vấn đề

Nhãn "sạch" hay "an toàn" trên sàn không cho người mua biết dựa vào đâu. GreenChain không tự nhận là xác thực được sự thật. Sàn chỉ cho thấy ai tuyên bố, dựa vào bằng chứng nào, và hồ sơ đã bị sửa ra sao.

## Các quy tắc chính

- Mỗi tuyên bố phải có bằng chứng, giới hạn của bằng chứng và bên chịu trách nhiệm.
- Bằng chứng có 4 cấp: chứng nhận hoặc kiểm nghiệm độc lập (1), mẫu đất nước (2), ảnh có vị trí (3), nhà cung cấp tự khai (4). Người đăng lô chọn loại giấy tờ, nhưng giấy tờ mới nộp tính là tự khai (4) tới khi quản trị đối chiếu và ghi lý do. Thấy khớp thì mới lên cấp theo loại, không khớp thì giữ cấp 4. Kiểm tra chéo giữa các nông hộ tính là tự khai.
- Mỗi màn hiện cùng một mã lô và một cấp. Sản phẩm có hồ sơ lô thì cấp lấy từ bằng chứng của lô, nên giấy VietGAP của vườn không nâng cấp cho lô xoài (cấp 3). Sản phẩm khác lấy từ tuyên bố, và ghi "Chưa có hồ sơ lô".
- Tồn kho không được lớn hơn số kho đã nhận trừ số đã bán của lô. Đặt hàng trừ kho ngay, đơn có một món thiếu hàng thì không ghi cả đơn.
- Trạng thái hồ sơ được suy ra từ khiếu nại và nhật ký, không ai đặt tay được. Còn khiếu nại mở thì là "Đang rà soát". Hết khiếu nại mà hồ sơ từng được sửa, hoặc lô có sự kiện đã khai báo ghi sai, thì là "Có hiệu chỉnh".
- Chỉ quản trị đóng được khiếu nại, phải chọn kết quả và ghi lý do: hồ sơ đã sửa, đã bổ sung bằng chứng, hoặc khiếu nại không đúng. Có hai khiếu nại thì đóng từng cái.
- Nhà cung cấp chỉ sửa được giá và tồn kho của lô mình, phải ghi lý do. Giá trị cũ nằm trong nhật ký. Việc này không đổi trạng thái hồ sơ.
- Nhật ký chỉ thêm, không sửa hay xóa dòng cũ. Người mua thấy khiếu nại, kết quả và lần sửa giá ngay trên hồ sơ lô.

## Xem thử trong 3 bước

Trang chủ có sẵn ba nút theo thứ tự này:

1. Mở hồ sơ lô xoài.
2. Báo cáo một điểm nghi vấn, sản phẩm chuyển sang "Đang rà soát".
3. Xử lý ở trang quản trị, rồi xem lại hồ sơ như người mua.

## Màn hình

| Vai trò | Làm được gì |
|---|---|
| Người mua | Lọc theo cấp bằng chứng và trạng thái hồ sơ, xem hồ sơ lô, quét QR, đặt hàng, báo cáo nghi vấn |
| Nhà cung cấp (vai Green Farm) | Đăng lô kèm tuyên bố và bằng chứng, sửa giá và tồn kho của lô mình có ghi lý do |
| Quản trị | Đối chiếu bằng chứng của lô mới, xem nhật ký, đóng khiếu nại theo kết quả, ghi nhận chỉnh sửa, xem số khiếu nại đang mở của từng nhà cung cấp |

![Bảng quản trị: ba khiếu nại đang mở](docs/images/quan-tri-khieu-nai.jpg)

Ảnh sản phẩm lấy từ Unsplash. Ảnh chụp ở trên làm trong môi trường không có mạng ngoài nên hiện biểu tượng thay cho ảnh.

## Chạy thử

Cần Node.js 20 trở lên.

```bash
npm install
npm run dev
```

- Trang chủ: http://localhost:3000
- Hồ sơ lô thí điểm: http://localhost:3000/#/traceability/BATCH-MANGO-20260615-001
- Quản trị: http://localhost:3000/#governance

Kiểm tra kiểu, quy tắc trạng thái và build:

```bash
npm run lint
npm test
npm run build
```

## Thay đổi ngày 29/12/2026

Bổ sung sau khi nộp bài, có AI viết code. Sửa những chỗ sàn nói sai so với chính quy tắc của mình:

- Người bán từng tự lên cấp 1 được, chỉ cần chọn "Giấy chứng nhận nhà nước". Giờ giấy tờ mới nộp phải qua đối chiếu.
- Lô xoài từng có hai mã và hai cấp khác nhau giữa đơn hàng và hồ sơ, và hồ sơ đã sửa vẫn ghi "Không có thay đổi".
- Từng bán được vượt kho. Số điện thoại sai cũng đặt được.
- Bỏ điểm trách nhiệm, hạng nhà cung cấp và tỷ lệ bằng chứng viết tay, vì không có cách tính. Bộ lọc giá không còn giấu giỏ quà 450.000đ.

## Thay đổi ngày 25/12/2026

Bổ sung sau khi nộp bài, có AI viết code.

- Báo cáo nghi vấn và theo dõi kết quả ngay trên hồ sơ lô. Trước đó báo cáo ở chân trang không đổi trạng thái sản phẩm, còn nhật ký không hiện lời người gửi.
- Quy tắc trạng thái tách ra `src/lib/governance.ts` và có test.
- Điện thoại: hồ sơ lô thu gọn từng bước, chiều dài trang giảm từ khoảng 8.100 còn 3.400 px; trang chủ từ khoảng 15.800 còn 9.200 px.
- Ảnh chậm hoặc hỏng thì hiện biểu tượng theo nhóm hàng, không còn ô trắng.
- Tách mã theo trang, font nằm trong web. Đo trên màn hình 390 px với mạng giả lập 1,6 Mbps, trung vị 5 lần, ảnh bị chặn: JS lần đầu từ 124 còn 102 KB, thời gian hiện nội dung chính của trang chủ từ khoảng 2,1 còn 1,4 giây.

### Khiếu nại có vòng đời riêng

Trước đó một trường trạng thái gánh cả hồ sơ lẫn khiếu nại. Nhà cung cấp chỉ cần sửa giá là khiếu nại đang mở của người mua chuyển thành "đã có kết quả", dù chưa ai xử lý. Giờ khiếu nại là dữ liệu riêng, có test cho từng quy tắc, gồm trường hợp trên. Phần này có AI viết code.

### Lô hàng ghi theo sự kiện

Mỗi việc xảy ra với lô xoài là một sự kiện: lúc xảy ra, lúc ghi, địa điểm, số lượng kèm đơn vị, bên giao, bên nhận. Sự kiện đã ghi thì không sửa. Khi ghi sai, thêm sự kiện mới và một khai báo lỗi trỏ tới sự kiện cũ. Ví dụ trong lô mẫu: lúc thu hoạch ghi 120 kg theo dự kiến, phiếu cân là 100 kg, người mua thấy cả hai dòng và lý do.

Cách làm này học theo [EPCIS của GS1](https://ref.gs1.org/guidelines/epcis-cbv), mục 5.9 về sự kiện ghi sai. Mình chỉ mượn ý ghi thêm thay vì sửa, chưa làm theo đúng định dạng của họ.

`src/lib/lotRules.ts` kiểm lô có nhất quán không: số lượng không tăng dọc đường, các bước đúng thứ tự thời gian, đủ bên giao và bên nhận, mẫu gắn với lô không lấy trước ngày thu hoạch, tồn kho không quá số đã nhận. Quy tắc này tìm ra dữ liệu mẫu ban đầu sai: lô 100 kg mà bán 180 kg, và kết quả kiểm nghiệm có trước ngày thu hoạch. Ngày 25/12/2026 mình sửa lại dữ liệu đó.

Cùng ngày, tên các tổ chức chứng nhận và phòng kiểm nghiệm có thật trong dữ liệu mẫu được đổi thành tên mẫu như "Phòng kiểm nghiệm Mẫu B", vì số chứng nhận trong bài là tự đặt.

## Giới hạn

- Chỉ lô xoài thí điểm có hồ sơ đầy đủ 5 bước. Hồ sơ lô có tiếng Việt và tiếng Anh. Trang quản trị và khu nhà cung cấp mới có tiếng Việt.
- Chưa có đăng nhập: ai mở `#governance` cũng thao tác được như quản trị. Bản thật cần phân quyền ở máy chủ.
- Dữ liệu nằm trong bộ nhớ trình duyệt, tải lại trang là mất.
- Mã dấu vân tay hồ sơ là chuỗi mẫu. Dự án chưa kết nối blockchain.
- Chưa thử với người mua thật. Trang "Đánh giá dự án" chỉ có kế hoạch thử: giả thuyết, câu hỏi, cách đo. Biểu đồ số giả định trước đây đã bỏ ngày 25/12/2026.

## Công nghệ

React 19, TypeScript, Vite, Tailwind CSS v4, qrcode.react. Mã nguồn chính nằm ở `src/App.tsx` (trạng thái và điều hướng), `src/data.ts` và `src/lots.ts` (dữ liệu mô phỏng), `src/lib/` (quy tắc và test) và `src/components/`.
