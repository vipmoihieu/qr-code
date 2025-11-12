<?php declare(strict_types=1); ?>
<!DOCTYPE html>
<html lang="vi">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>QR Studio – Trình tạo mã QR chuyên nghiệp</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="assets/styles.css">
</head>
<body>
<svg xmlns="http://www.w3.org/2000/svg" style="display:none">
    <symbol id="icon-url" viewBox="0 0 24 24">
        <path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" d="M13.828 10.172a4 4 0 00-5.656 0l-2 2a4 4 0 105.656 5.656l1-1"></path>
        <path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" d="M10.172 13.828a4 4 0 005.656 0l2-2a4 4 0 00-5.656-5.656l-1 1"></path>
    </symbol>
    <symbol id="icon-text" viewBox="0 0 24 24">
        <path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" d="M9 12h6m-6 4h6m-6-8h3m6 2V9a2 2 0 00-.586-1.414l-3-3A2 2 0 0013 4H7a2 2 0 00-2 2v12a2 2 0 002 2h6a2 2 0 002-2v-5"></path>
    </symbol>
    <symbol id="icon-vcard" viewBox="0 0 24 24">
        <rect x="3.8" y="5" width="16.4" height="14" rx="2.4" ry="2.4" fill="none" stroke="currentColor" stroke-width="1.8"></rect>
        <circle cx="9" cy="11" r="2" fill="none" stroke="currentColor" stroke-width="1.8"></circle>
        <path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" d="M6.5 16.5c.6-1.5 1.9-2.4 2.5-2.4s1.9.9 2.5 2.4"></path>
        <path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" d="M13.5 10h5"></path>
        <path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" d="M13.5 14h4"></path>
    </symbol>
    <symbol id="icon-wifi" viewBox="0 0 24 24">
        <path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" d="M4.5 9.75a9.75 9.75 0 0 1 15 0"></path>
        <path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" d="M6.75 12.75a6.25 6.25 0 0 1 10.5 0"></path>
        <path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" d="M9.5 15.75a3.25 3.25 0 0 1 5 0"></path>
        <circle cx="12" cy="19" r="1.3" fill="currentColor"></circle>
    </symbol>
    <symbol id="icon-email" viewBox="0 0 24 24">
        <rect x="3.5" y="6" width="17" height="12" rx="2.2" ry="2.2" fill="none" stroke="currentColor" stroke-width="1.8"></rect>
        <path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" d="M4.5 7.5l7.5 6 7.5-6"></path>
    </symbol>
    <symbol id="icon-phone" viewBox="0 0 24 24">
        <rect x="7.25" y="3.5" width="9.5" height="17" rx="2.2" ry="2.2" fill="none" stroke="currentColor" stroke-width="1.8"></rect>
        <line x1="9.5" y1="7" x2="14.5" y2="7" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"></line>
        <circle cx="12" cy="17.5" r="1.1" fill="currentColor"></circle>
    </symbol>
    <symbol id="icon-sms" viewBox="0 0 24 24">
        <path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" d="M5 6.5h14a2 2 0 012 2v7a2 2 0 01-2 2h-6l-3.5 3.5V17.5H5a2 2 0 01-2-2v-7a2 2 0 012-2z"></path>
        <circle cx="9" cy="11.5" r="1" fill="currentColor"></circle>
        <circle cx="12" cy="11.5" r="1" fill="currentColor"></circle>
        <circle cx="15" cy="11.5" r="1" fill="currentColor"></circle>
    </symbol>
</svg>
<header class="hero">
    <div class="wrapper">
        <nav class="top-nav" aria-label="Điều hướng chính">
            <a class="brand" href="#generator" aria-label="QR Studio">QR Studio</a>
            <div class="nav-actions">
                <a href="#features">Tính năng</a>
                <a href="#generator">Bắt đầu tạo</a>
                <a href="?demo=1#generator">Xem demo</a>
                <a href="#faq">Hỏi đáp</a>
            </div>
        </nav>
        <div class="hero-content">
            <div class="hero-text">
                <h1>Trình tạo mã QR chuẩn doanh nghiệp</h1>
                <p>Tạo mã QR miễn phí với chất lượng in ấn, tùy chỉnh sâu và logo thương hiệu. Xuất ngay PNG, SVG, PDF hoặc in poster trực tiếp.</p>
                <div class="hero-cta">
                    <a class="primary-button" href="#generator">Khởi tạo QR của bạn</a>
                    <a class="ghost-button" href="?demo=1#generator">Xem thử bản demo</a>
                    <a class="ghost-button" href="#features">Khám phá thêm</a>
                </div>
            </div>
            <div class="hero-preview" aria-hidden="true">
                <img src="assets/hero-illustration.svg" alt="" loading="lazy">
            </div>
        </div>
    </div>
</header>

<main>
    <section id="generator" class="generator-section">
        <div class="wrapper layout">
            <form id="qr-form" class="control-panel" novalidate>
                <h2>Cấu hình nội dung</h2>
                <p class="section-intro">Chọn loại nội dung bạn muốn mã hóa, nhập thông tin và xem mã QR cập nhật theo thời gian thực.</p>

                <fieldset class="content-switcher" aria-describedby="content-switcher-description">
                    <legend>Loại nội dung</legend>
                    <p id="content-switcher-description">Chúng tôi hỗ trợ URL, WiFi, danh thiếp vCard, SMS, email và nhiều hơn nữa.</p>
                    <div role="tablist" aria-label="Loại nội dung QR">
                        <button type="button" class="content-tab is-active" role="tab" aria-selected="true" data-target="url">
                            <svg class="tab-icon" aria-hidden="true">
                                <use href="#icon-url"></use>
                            </svg>
                            <span class="tab-label">URL</span>
                        </button>
                        <button type="button" class="content-tab" role="tab" aria-selected="false" data-target="text">
                            <svg class="tab-icon" aria-hidden="true">
                                <use href="#icon-text"></use>
                            </svg>
                            <span class="tab-label">Văn bản</span>
                        </button>
                        <button type="button" class="content-tab" role="tab" aria-selected="false" data-target="vcard">
                            <svg class="tab-icon" aria-hidden="true">
                                <use href="#icon-vcard"></use>
                            </svg>
                            <span class="tab-label">vCard</span>
                        </button>
                        <button type="button" class="content-tab" role="tab" aria-selected="false" data-target="wifi">
                            <svg class="tab-icon" aria-hidden="true">
                                <use href="#icon-wifi"></use>
                            </svg>
                            <span class="tab-label">WiFi</span>
                        </button>
                        <button type="button" class="content-tab" role="tab" aria-selected="false" data-target="email">
                            <svg class="tab-icon" aria-hidden="true">
                                <use href="#icon-email"></use>
                            </svg>
                            <span class="tab-label">Email</span>
                        </button>
                        <button type="button" class="content-tab" role="tab" aria-selected="false" data-target="phone">
                            <svg class="tab-icon" aria-hidden="true">
                                <use href="#icon-phone"></use>
                            </svg>
                            <span class="tab-label">Điện thoại</span>
                        </button>
                        <button type="button" class="content-tab" role="tab" aria-selected="false" data-target="sms">
                            <svg class="tab-icon" aria-hidden="true">
                                <use href="#icon-sms"></use>
                            </svg>
                            <span class="tab-label">SMS</span>
                        </button>
                    </div>
                    <input type="hidden" name="content_type" id="content-type" value="url">
                </fieldset>

                <div class="content-panels">
                    <section class="content-panel is-active" id="panel-url" data-type="url" role="tabpanel">
                        <div class="field">
                            <label for="url-input">Liên kết cần mã hóa</label>
                            <input type="url" id="url-input" name="url" placeholder="https://...">
                            <p class="field-hint">URL sẽ được tự động chuẩn hóa để đảm bảo khả năng quét cao nhất.</p>
                        </div>
                    </section>

                    <section class="content-panel" id="panel-text" data-type="text" role="tabpanel">
                        <div class="field">
                            <label for="text-input">Nội dung văn bản</label>
                            <textarea id="text-input" name="text" rows="4" placeholder="Nhập văn bản cần chia sẻ..."></textarea>
                        </div>
                    </section>

                    <section class="content-panel" id="panel-vcard" data-type="vcard" role="tabpanel">
                        <div class="field-group grid-2">
                            <div class="field">
                                <label for="vcard-first-name">Tên</label>
                                <input type="text" id="vcard-first-name" name="vcard_first_name" placeholder="Ngọc">
                            </div>
                            <div class="field">
                                <label for="vcard-last-name">Họ</label>
                                <input type="text" id="vcard-last-name" name="vcard_last_name" placeholder="Trần">
                            </div>
                        </div>
                        <div class="field-group grid-2">
                            <div class="field">
                                <label for="vcard-title">Chức danh</label>
                                <input type="text" id="vcard-title" name="vcard_title" placeholder="Giám đốc marketing">
                            </div>
                            <div class="field">
                                <label for="vcard-company">Công ty</label>
                                <input type="text" id="vcard-company" name="vcard_company" placeholder="QR Studio">
                            </div>
                        </div>
                        <div class="field-group grid-2">
                            <div class="field">
                                <label for="vcard-phone">Điện thoại</label>
                                <input type="tel" id="vcard-phone" name="vcard_phone" placeholder="+84 912 345 678">
                            </div>
                            <div class="field">
                                <label for="vcard-email">Email</label>
                                <input type="email" id="vcard-email" name="vcard_email" placeholder="hello@domain.com">
                            </div>
                        </div>
                        <div class="field">
                            <label for="vcard-website">Website</label>
                            <input type="url" id="vcard-website" name="vcard_website" placeholder="https://qrstudio.vn">
                        </div>
                        <div class="field">
                            <label for="vcard-address">Địa chỉ</label>
                            <textarea id="vcard-address" name="vcard_address" rows="2" placeholder="Số nhà, đường, quận, thành phố"></textarea>
                        </div>
                        <div class="field">
                            <label for="vcard-note">Ghi chú</label>
                            <textarea id="vcard-note" name="vcard_note" rows="2" placeholder="Ví dụ: Hẹn gặp tại triển lãm Tech Expo."></textarea>
                        </div>
                    </section>

                    <section class="content-panel" id="panel-wifi" data-type="wifi" role="tabpanel">
                        <div class="field">
                            <label for="wifi-ssid">Tên mạng (SSID)</label>
                            <input type="text" id="wifi-ssid" name="wifi_ssid" placeholder="QRStudio Guest">
                        </div>
                        <div class="field">
                            <label for="wifi-password">Mật khẩu</label>
                            <input type="text" id="wifi-password" name="wifi_password" placeholder="••••••••">
                        </div>
                        <div class="field">
                            <label for="wifi-security">Bảo mật</label>
                            <select id="wifi-security" name="wifi_security">
                                <option value="WPA">WPA/WPA2/WPA3</option>
                                <option value="WEP">WEP</option>
                                <option value="nopass">Không mật khẩu</option>
                            </select>
                        </div>
                        <div class="field checkbox">
                            <input type="checkbox" id="wifi-hidden" name="wifi_hidden">
                            <label for="wifi-hidden">Mạng ẩn</label>
                        </div>
                    </section>

                    <section class="content-panel" id="panel-email" data-type="email" role="tabpanel">
                        <div class="field">
                            <label for="email-address">Gửi đến</label>
                            <input type="email" id="email-address" name="email_address" placeholder="contact@domain.com">
                        </div>
                        <div class="field">
                            <label for="email-subject">Tiêu đề</label>
                            <input type="text" id="email-subject" name="email_subject" placeholder="Xin chào từ QR Studio">
                        </div>
                        <div class="field">
                            <label for="email-body">Nội dung</label>
                            <textarea id="email-body" name="email_body" rows="3" placeholder="Nhập nội dung email"></textarea>
                        </div>
                    </section>

                    <section class="content-panel" id="panel-phone" data-type="phone" role="tabpanel">
                        <div class="field">
                            <label for="phone-number">Số điện thoại</label>
                            <input type="tel" id="phone-number" name="phone_number" placeholder="+84 912 345 678">
                        </div>
                    </section>

                    <section class="content-panel" id="panel-sms" data-type="sms" role="tabpanel">
                        <div class="field">
                            <label for="sms-number">Số điện thoại</label>
                            <input type="tel" id="sms-number" name="sms_number" placeholder="+84 912 345 678">
                        </div>
                        <div class="field">
                            <label for="sms-message">Nội dung tin nhắn</label>
                            <textarea id="sms-message" name="sms_message" rows="2" placeholder="Nhập nội dung SMS"></textarea>
                        </div>
                    </section>
                </div>

                <section class="template-section">
                    <h3>Mẫu thiết kế nhanh</h3>
                    <p class="section-intro">Áp dụng nhanh bảng màu, kiểu chấm và khung tương tự QR.io – bạn vẫn có thể chỉnh lại từng tùy chọn sau đó.</p>
                    <div class="template-grid">
                        <button type="button" class="template-card" data-template="business" aria-pressed="false">
                            <span class="template-swatches">
                                <span aria-hidden="true" class="swatch" style="--swatch-color:#0d47a1"></span>
                                <span aria-hidden="true" class="swatch" style="--swatch-color:#1e3a8a"></span>
                                <span aria-hidden="true" class="swatch" style="--swatch-color:#ffffff"></span>
                            </span>
                            <span class="template-text">
                                <strong>Doanh nghiệp</strong>
                                <small>Classy dots, CTA khung badge</small>
                            </span>
                        </button>
                        <button type="button" class="template-card" data-template="gradient" aria-pressed="false">
                            <span class="template-swatches">
                                <span aria-hidden="true" class="swatch" style="--swatch-color:#ec4899"></span>
                                <span aria-hidden="true" class="swatch" style="--swatch-color:#a855f7"></span>
                                <span aria-hidden="true" class="swatch" style="--swatch-color:#111827"></span>
                            </span>
                            <span class="template-text">
                                <strong>Gradient neon</strong>
                                <small>Gradient tuyến tính & khung nổi</small>
                            </span>
                        </button>
                        <button type="button" class="template-card" data-template="sunset" aria-pressed="false">
                            <span class="template-swatches">
                                <span aria-hidden="true" class="swatch" style="--swatch-color:#f97316"></span>
                                <span aria-hidden="true" class="swatch" style="--swatch-color:#f59e0b"></span>
                                <span aria-hidden="true" class="swatch" style="--swatch-color:#0f172a"></span>
                            </span>
                            <span class="template-text">
                                <strong>Hoàng hôn</strong>
                                <small>Dots tròn & CTA dạng nhãn</small>
                            </span>
                        </button>
                        <button type="button" class="template-card" data-template="minimal" aria-pressed="false">
                            <span class="template-swatches">
                                <span aria-hidden="true" class="swatch" style="--swatch-color:#111827"></span>
                                <span aria-hidden="true" class="swatch" style="--swatch-color:#4b5563"></span>
                                <span aria-hidden="true" class="swatch" style="--swatch-color:#f3f4f6"></span>
                            </span>
                            <span class="template-text">
                                <strong>Tối giản</strong>
                                <small>Monochrome & không khung</small>
                            </span>
                        </button>
                    </div>
                </section>

                <details class="advanced-block" open>
                    <summary>Tùy chỉnh giao diện</summary>
                    <div class="field-group grid-2">
                        <div class="field">
                            <label for="qr-size">Kích thước (px)</label>
                            <input type="range" id="qr-size" name="size" min="200" max="640" step="10" value="360">
                            <span class="range-value" data-for="qr-size">360 px</span>
                        </div>
                        <div class="field">
                            <label for="qr-margin">Lề trắng (px)</label>
                            <input type="range" id="qr-margin" name="margin" min="0" max="50" step="2" value="20">
                            <span class="range-value" data-for="qr-margin">20 px</span>
                        </div>
                    </div>
                    <div class="field-group grid-3">
                        <div class="field">
                            <label for="qr-error">Độ sửa lỗi</label>
                            <select id="qr-error" name="error">
                                <option value="L">Thấp (L - 7%)</option>
                                <option value="M" selected>Trung bình (M - 15%)</option>
                                <option value="Q">Cao (Q - 25%)</option>
                                <option value="H">Rất cao (H - 30%)</option>
                            </select>
                        </div>
                        <div class="field">
                            <label for="qr-shape">Kiểu điểm ảnh</label>
                            <select id="qr-shape" name="shape">
                                <option value="square">Vuông</option>
                                <option value="rounded" selected>Bo tròn</option>
                                <option value="dots">Dạng chấm</option>
                                <option value="classy">Classy</option>
                                <option value="classy-rounded">Classy bo tròn</option>
                            </select>
                        </div>
                        <div class="field">
                            <label for="qr-eye-shape">Góc mắt QR</label>
                            <select id="qr-eye-shape" name="eye_shape">
                                <option value="square">Vuông</option>
                                <option value="extra-rounded">Bo mạnh</option>
                                <option value="dot">Tròn</option>
                            </select>
                        </div>
                    </div>
                    <div class="field-group grid-3">
                        <div class="field">
                            <label for="qr-foreground">Màu điểm ảnh</label>
                            <input type="color" id="qr-foreground" name="foreground" value="#0d47a1">
                        </div>
                        <div class="field">
                            <label for="qr-gradient-toggle">Sử dụng gradient</label>
                            <select id="qr-gradient-toggle" name="gradient_toggle">
                                <option value="off" selected>Tắt</option>
                                <option value="linear">Gradient tuyến tính</option>
                                <option value="radial">Gradient tâm</option>
                            </select>
                        </div>
                        <div class="field gradient-angle hidden" data-gradient>
                            <label for="qr-gradient-rotation">Góc gradient (°)</label>
                            <input type="number" id="qr-gradient-rotation" name="gradient_rotation" min="0" max="360" step="5" value="45">
                        </div>
                    </div>
                    <div class="field-group grid-2 gradient-controls hidden" data-gradient>
                        <div class="field">
                            <label for="qr-gradient-start">Màu đầu</label>
                            <input type="color" id="qr-gradient-start" name="gradient_start" value="#0d47a1">
                        </div>
                        <div class="field">
                            <label for="qr-gradient-end">Màu cuối</label>
                            <input type="color" id="qr-gradient-end" name="gradient_end" value="#1976d2">
                        </div>
                    </div>
                    <div class="field-group grid-3">
                        <div class="field">
                            <label for="qr-eye-color">Màu góc</label>
                            <input type="color" id="qr-eye-color" name="eye_color" value="#0d47a1">
                        </div>
                        <div class="field">
                            <label for="qr-eye-dot-color">Màu điểm mắt</label>
                            <input type="color" id="qr-eye-dot-color" name="eye_dot_color" value="#0d47a1">
                        </div>
                        <div class="field">
                            <label for="qr-background">Màu nền</label>
                            <input type="color" id="qr-background" name="background" value="#ffffff">
                        </div>
                    </div>
                </details>

                <details class="advanced-block">
                    <summary>Logo &amp; thương hiệu</summary>
                    <div class="field">
                        <label for="qr-logo">Tải logo (PNG, SVG)</label>
                        <input type="file" id="qr-logo" name="logo" accept="image/png,image/svg+xml,image/jpeg">
                        <p class="field-hint">Logo sẽ được chèn ở giữa mã QR. Nên sử dụng ảnh nền trong suốt để đạt hiệu quả cao nhất.</p>
                    </div>
                    <div class="field-group grid-2">
                        <div class="field">
                            <label for="qr-logo-size">Tỷ lệ logo</label>
                            <input type="range" id="qr-logo-size" name="logo_size" min="0.1" max="0.35" step="0.01" value="0.18">
                            <span class="range-value" data-for="qr-logo-size">18%</span>
                        </div>
                        <div class="field">
                            <label for="qr-logo-margin">Lề logo</label>
                            <input type="range" id="qr-logo-margin" name="logo_margin" min="0" max="0.4" step="0.02" value="0.1">
                            <span class="range-value" data-for="qr-logo-margin">10%</span>
                        </div>
                    </div>
                    <div class="field checkbox">
                        <input type="checkbox" id="qr-logo-background" name="logo_background" checked>
                        <label for="qr-logo-background">Tự động thêm nền trắng sau logo</label>
                    </div>
                    <button type="button" class="ghost-button" id="clear-logo">Xóa logo</button>
                </details>

                <details class="advanced-block">
                    <summary>Khung &amp; lời kêu gọi hành động</summary>
                    <div class="field">
                        <label for="frame-style">Kiểu khung</label>
                        <select id="frame-style" name="frame_style" data-frame-control>
                            <option value="none">Không dùng khung</option>
                            <option value="badge">Khung badge nổi</option>
                            <option value="label">Khung nhãn dài</option>
                            <option value="circle">Tem tròn</option>
                        </select>
                    </div>
                    <div class="field">
                        <label for="frame-text">Thông điệp CTA</label>
                        <input type="text" id="frame-text" name="frame_text" data-frame-control placeholder="Ví dụ: Quét để xem menu">
                        <div class="inline-controls">
                            <label class="checkbox-inline">
                                <input type="checkbox" id="frame-uppercase" name="frame_uppercase" data-frame-control>
                                <span>Viết HOA toàn bộ</span>
                            </label>
                            <div class="checkbox-inline">
                                <label for="frame-font-weight">Độ đậm chữ</label>
                                <select id="frame-font-weight" name="frame_font_weight" data-frame-control>
                                    <option value="600" selected>Đậm vừa</option>
                                    <option value="500">Trung bình</option>
                                    <option value="700">Rất đậm</option>
                                </select>
                            </div>
                        </div>
                    </div>
                    <div class="field-group grid-3">
                        <div class="field">
                            <label for="frame-background">Màu khung</label>
                            <input type="color" id="frame-background" name="frame_background" data-frame-control value="#0d47a1">
                        </div>
                        <div class="field">
                            <label for="frame-border-color">Màu viền</label>
                            <input type="color" id="frame-border-color" name="frame_border" data-frame-control value="#0d47a1">
                        </div>
                        <div class="field">
                            <label for="frame-text-color">Màu chữ</label>
                            <input type="color" id="frame-text-color" name="frame_text_color" data-frame-control value="#ffffff">
                        </div>
                    </div>
                    <div class="field-group grid-2">
                        <div class="field">
                            <label for="frame-padding">Khoảng cách khung</label>
                            <input type="range" id="frame-padding" name="frame_padding" data-frame-control min="12" max="120" step="2" value="36">
                            <span class="range-value" data-for="frame-padding">36 px</span>
                        </div>
                        <div class="field">
                            <label for="frame-border-width">Độ dày viền</label>
                            <input type="range" id="frame-border-width" name="frame_border_width" data-frame-control min="0" max="40" step="1" value="6">
                            <span class="range-value" data-for="frame-border-width">6 px</span>
                        </div>
                    </div>
                    <div class="field-group grid-2">
                        <div class="field">
                            <label for="frame-radius">Bo góc</label>
                            <input type="range" id="frame-radius" name="frame_radius" data-frame-control min="0" max="80" step="2" value="28">
                            <span class="range-value" data-for="frame-radius">28 px</span>
                        </div>
                        <div class="field">
                            <label for="frame-text-size">Cỡ chữ CTA</label>
                            <input type="range" id="frame-text-size" name="frame_text_size" data-frame-control min="14" max="36" step="1" value="20">
                            <span class="range-value" data-for="frame-text-size">20 px</span>
                        </div>
                    </div>
                    <p class="field-hint">Khung và CTA sẽ được render vào file PNG/SVG/PDF tương tự QR.io. EPS thuần vector chỉ bao gồm mã QR không khung.</p>
                </details>

                <div class="form-actions">
                    <button type="submit" class="primary-button">Cập nhật mã QR</button>
                    <button type="button" class="secondary-button" id="reset-form">Đặt lại</button>
                </div>
                <p class="disclaimer">Tất cả dữ liệu được xử lý trực tiếp trên trình duyệt của bạn. Chúng tôi không lưu trữ thông tin nào.</p>
            </form>

            <aside class="preview-panel">
                <div class="preview-card">
                    <div class="preview-header">
                        <h2>Xem trước &amp; tải xuống</h2>
                        <p id="preview-status" class="preview-status" role="status" aria-live="polite"></p>
                    </div>
                    <div id="qr-preview" class="qr-preview" role="img" aria-label="Xem trước mã QR">
                        <div class="qr-frame" data-frame-wrapper data-style="none">
                            <div class="qr-frame-canvas" id="qr-canvas-target"></div>
                            <div class="qr-frame-label" id="qr-frame-label" data-empty="true">Quét mã QR</div>
                        </div>
                    </div>
                    <div class="download-actions">
                        <button type="button" class="download-button" data-download="png">Tải PNG</button>
                        <button type="button" class="download-button" data-download="svg">Tải SVG</button>
                        <button type="button" class="download-button" data-download="pdf">Tải PDF</button>
                        <button type="button" class="download-button" data-download="eps">Tải EPS vector</button>
                    </div>
                    <div class="preset-downloads">
                        <h3>Xuất nhanh poster</h3>
                        <div class="preset-buttons">
                            <button type="button" class="tag-button" data-preset="600">600px</button>
                            <button type="button" class="tag-button" data-preset="1000">1000px</button>
                            <button type="button" class="tag-button" data-preset="1600">1600px</button>
                        </div>
                        <p class="preview-note">Các preset giúp bạn chuẩn bị nhanh file in ấn khổ A4/A3.</p>
                    </div>
                </div>

                <div class="insight-card">
                    <h3>Mẹo tối ưu quét</h3>
                    <ul>
                        <li>Giữ tỷ lệ tương phản cao giữa mã QR và nền.</li>
                        <li>Không đặt logo che quá 30% diện tích mã.</li>
                        <li>In ở kích thước tối thiểu 3 x 3 cm cho khoảng cách xem 1m.</li>
                        <li>Luôn kiểm tra bằng 2-3 ứng dụng quét khác nhau.</li>
                    </ul>
                </div>
            </aside>
        </div>
    </section>

    <section id="features" class="feature-section">
        <div class="wrapper feature-grid">
            <article>
                <h3>Tùy chỉnh chuyên sâu</h3>
                <p>Từ gradient màu sắc, kiểu góc mắt đến logo thương hiệu – QR Studio mang đến khả năng cá nhân hóa toàn diện mà vẫn đảm bảo khả năng đọc.</p>
            </article>
            <article>
                <h3>Tối ưu hiệu suất</h3>
                <p>Hoạt động hoàn toàn client-side, tải tức thì, không cần backend và tương thích mọi máy chủ hỗ trợ PHP 8 trở lên.</p>
            </article>
            <article>
                <h3>Xuất file linh hoạt</h3>
                <p>Tải về PNG, SVG, PDF, EPS vector hoặc preset kích thước lớn cho in ấn. File vector giữ nguyên chất lượng ở mọi độ phân giải.</p>
            </article>
        </div>
    </section>

    <section id="faq" class="faq-section">
        <div class="wrapper">
            <h2>Câu hỏi thường gặp</h2>
            <div class="faq-grid">
                <article>
                    <h3>Tôi có thể dùng mã QR cho mục đích thương mại?</h3>
                    <p>Hoàn toàn được. QR Studio miễn phí và không giới hạn số lượng mã QR bạn tạo. Không có watermark hay đăng ký.</p>
                </article>
                <article>
                    <h3>Logo có ảnh hưởng đến khả năng quét?</h3>
                    <p>Nếu logo không che quá nhiều điểm ảnh và giữ độ tương phản tốt, mã QR vẫn dễ dàng được đọc. Tăng độ sửa lỗi để an toàn hơn.</p>
                </article>
                <article>
                    <h3>Có cần internet khi quét mã?</h3>
                    <p>Mã QR hoạt động ngoại tuyến, tuy nhiên nội dung của bạn (ví dụ đường dẫn web) có thể yêu cầu kết nối mạng để truy cập.</p>
                </article>
            </div>
        </div>
    </section>
</main>

<footer class="page-footer">
    <div class="wrapper">
        <p>&copy; <?php echo date('Y'); ?> QR Studio. Được xây dựng bởi đội ngũ đam mê trải nghiệm số.</p>
    </div>
</footer>

<script src="https://cdn.jsdelivr.net/npm/qr-code-styling@1.6.0/lib/index.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js" integrity="sha512-Xh1fZtwxWQHtRT6heAQ7Ez+KJ0C5EvhczHxVn9Yx8RJWb1x1o1t4bm/FYnSX8eK3opgDdGztJ0z3zY6X2b8m9A==" crossorigin="anonymous" referrerpolicy="no-referrer"></script>
<script src="assets/app.js"></script>
</body>
</html>
