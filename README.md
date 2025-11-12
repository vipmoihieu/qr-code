# QR Studio – Trình tạo mã QR chuyên nghiệp

Ứng dụng web bằng PHP cung cấp giao diện trực quan để tạo mã QR miễn phí với khả năng tùy biến cao, hỗ trợ logo thương hiệu và tải xuống đa định dạng (PNG, SVG, PDF, EPS vector).

## Tính năng nổi bật

- 🎯 **Trình biên soạn nội dung đa dạng**: hỗ trợ URL, văn bản, danh thiếp vCard, WiFi, email, cuộc gọi và SMS với biểu mẫu tối ưu.
- 🧩 **Tuỳ biến giao diện chuyên sâu**: điều chỉnh kích thước, màu sắc, gradient, kiểu điểm ảnh, góc mắt và chèn logo với kích cỡ linh hoạt.
- 🎨 **Mẫu và khung giống QR.io**: chọn preset màu sắc/kiểu chấm, bật khung badge, nhãn CTA hay tem tròn và kiểm soát màu nền, viền, chữ theo ý muốn.
- ⚡ **Xem trước theo thời gian thực**: mọi thay đổi lập tức áp dụng lên bản xem trước với trạng thái phản hồi rõ ràng.
- 🖨️ **Xuất file chất lượng cao**: tải xuống PNG, SVG, PDF, EPS vector hoặc chọn preset kích thước lớn phục vụ in ấn poster.
- 🛡️ **Bảo mật tuyệt đối**: toàn bộ dữ liệu được xử lý trên trình duyệt, không truyền tới máy chủ.

## Cấu trúc thư mục

```
public/
├── assets/
│   ├── app.js               # Logic giao diện và kết nối thư viện QR
│   ├── styles.css           # Thiết kế giao diện hiện đại, đáp ứng
│   └── hero-illustration.svg # Minh họa trang chủ
└── index.php                # Trang chính hiển thị form và xem trước
```

## Hướng dẫn chạy

1. Cài đặt PHP 8 (hoặc mới hơn).
2. Chạy máy chủ phát triển của PHP từ thư mục dự án:

   ```bash
   php -S localhost:8000 -t public
   ```

3. Mở trình duyệt và truy cập `http://localhost:8000` để bắt đầu tạo mã QR.

### Xem nhanh bản demo

- Truy cập trực tiếp `http://localhost:8000/?demo=1#generator` để xem cấu hình mẫu được điền sẵn với template QR.io.
- Có thể truyền thêm `type` (ví dụ `?demo=1&type=wifi`) hoặc `template` (ví dụ `&template=gradient`) để xem các biến thể khác nhau.
- Khi bắt đầu chỉnh sửa, thông báo "demo" sẽ tự động tắt để trả về quy trình tạo mã QR cá nhân.

> **Lưu ý:** Ứng dụng sử dụng thư viện [qr-code-styling](https://github.com/kozakdenys/qr-code-styling), [qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator) và [jsPDF](https://github.com/parallax/jsPDF) từ CDN. Đảm bảo máy chủ có thể truy cập internet hoặc tự lưu trữ thư viện nếu cần hoạt động ngoại tuyến.

> **Xuất EPS:** Để duy trì định dạng vector thuần, file EPS bỏ qua gradient, logo và khung/CTA nếu có. Màu của mã sẽ lấy theo điểm bắt đầu của gradient (nếu bật).

## Tuỳ biến thêm

- Thêm preset nội dung mới bằng cách mở rộng các panel trong `public/index.php` và logic kết hợp dữ liệu tại `public/assets/app.js`.
- Điều chỉnh phối màu, font chữ hoặc hiệu ứng đổ bóng trong `public/assets/styles.css` để phù hợp với thương hiệu.
- Nếu muốn hỗ trợ thống kê lượt quét, tích hợp thêm backend hoặc các dịch vụ rút gọn URL.

## Giấy phép

Dự án được phát hành dưới giấy phép MIT. Bạn có thể sử dụng cho mục đích cá nhân hoặc thương mại mà không mất phí.
