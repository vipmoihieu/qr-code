
(function () {
    const form = document.getElementById('qr-form');
    const previewContainer = document.getElementById('qr-preview');
    const canvasTarget = document.getElementById('qr-canvas-target');
    const frameWrapper = document.querySelector('[data-frame-wrapper]');
    const frameLabel = document.getElementById('qr-frame-label');
    const statusLine = document.getElementById('preview-status');
    const contentTypeInput = document.getElementById('content-type');
    const contentTabs = document.querySelectorAll('.content-tab');
    const panels = document.querySelectorAll('.content-panel');
    const downloadButtons = document.querySelectorAll('[data-download]');
    const presetButtons = document.querySelectorAll('[data-preset]');
    const templateButtons = document.querySelectorAll('[data-template]');
    const rangeValueEls = document.querySelectorAll('.range-value');
    const gradientToggle = document.getElementById('qr-gradient-toggle');
    const gradientControls = document.querySelectorAll('[data-gradient]');
    const logoInput = document.getElementById('qr-logo');
    const clearLogoButton = document.getElementById('clear-logo');
    const resetButton = document.getElementById('reset-form');
    const jsPDF = window.jspdf?.jsPDF;

    const placeholderData = 'https://qrstudio.vn/gioi-thieu';
    const templates = {
        business: {
            label: 'Doanh nghiệp',
            appearance: {
                shape: 'classy-rounded',
                eyeShape: 'extra-rounded',
                foreground: '#0d47a1',
                background: '#ffffff',
                errorLevel: 'Q',
                eyeColor: '#0d47a1',
                eyeDotColor: '#0b5ac2',
                gradientMode: 'off'
            },
            frame: {
                style: 'badge',
                rawText: 'Quét để xem profile',
                uppercase: true,
                backgroundColor: '#0d47a1',
                borderColor: '#0d47a1',
                textColor: '#ffffff',
                padding: 44,
                borderWidth: 0,
                cornerRadius: 32,
                textSize: 20,
                fontWeight: '600'
            }
        },
        gradient: {
            label: 'Gradient neon',
            appearance: {
                shape: 'dots',
                eyeShape: 'dot',
                foreground: '#ec4899',
                background: '#0b1120',
                errorLevel: 'H',
                eyeColor: '#f472b6',
                eyeDotColor: '#c084fc',
                gradientMode: 'linear',
                gradientStart: '#ec4899',
                gradientEnd: '#a855f7',
                gradientRotation: 38
            },
            frame: {
                style: 'badge',
                rawText: 'QUÉT NGAY',
                uppercase: true,
                backgroundColor: '#0b1120',
                borderColor: '#a855f7',
                textColor: '#f472b6',
                padding: 48,
                borderWidth: 6,
                cornerRadius: 36,
                textSize: 22,
                fontWeight: '700'
            }
        },
        sunset: {
            label: 'Hoàng hôn',
            appearance: {
                shape: 'rounded',
                eyeShape: 'extra-rounded',
                foreground: '#f97316',
                background: '#0f172a',
                errorLevel: 'Q',
                eyeColor: '#f97316',
                eyeDotColor: '#fb923c',
                gradientMode: 'off'
            },
            frame: {
                style: 'label',
                rawText: 'Scan để đặt bàn',
                uppercase: false,
                backgroundColor: '#0f172a',
                borderColor: '#f59e0b',
                textColor: '#fbbf24',
                padding: 40,
                borderWidth: 5,
                cornerRadius: 34,
                textSize: 20,
                fontWeight: '600'
            }
        },
        minimal: {
            label: 'Tối giản',
            appearance: {
                shape: 'square',
                eyeShape: 'square',
                foreground: '#111827',
                background: '#f3f4f6',
                errorLevel: 'M',
                eyeColor: '#111827',
                eyeDotColor: '#1f2937',
                gradientMode: 'off'
            },
            frame: {
                style: 'none',
                rawText: '',
                uppercase: false,
                backgroundColor: '#111827',
                borderColor: '#111827',
                textColor: '#ffffff',
                padding: 36,
                borderWidth: 0,
                cornerRadius: 28,
                textSize: 20,
                fontWeight: '600'
            }
        }
    };

    let logoDataURL = '';
    let isDemoMode = false;

    if (!form || !canvasTarget || typeof QRCodeStyling === 'undefined') {
        if (statusLine && typeof QRCodeStyling === 'undefined') {
            statusLine.textContent = 'Không thể tải thư viện QR. Kiểm tra kết nối mạng của bạn.';
            statusLine.dataset.state = 'error';
        }
        return;
    }

    const qrCode = new QRCodeStyling({
        width: 360,
        height: 360,
        margin: 20,
        data: placeholderData,
        type: 'svg',
        qrOptions: {
            errorCorrectionLevel: 'M'
        },
        dotsOptions: {
            color: '#0d47a1',
            type: 'rounded'
        },
        backgroundOptions: {
            color: '#ffffff'
        }
    });

    qrCode.append(canvasTarget);

    const showGradientControls = (mode) => {
        gradientControls.forEach((block) => {
            if (mode === 'off') {
                block.classList.add('hidden');
            } else {
                block.classList.remove('hidden');
            }
        });
    };

    const syncRangeValue = (input) => {
        const valueEl = document.querySelector(`.range-value[data-for="${input.id}"]`);
        if (!valueEl) {
            return;
        }
        if (input.type === 'range' && input.step && Number(input.step) < 1) {
            valueEl.textContent = `${Math.round(Number(input.value) * 100)}%`;
        } else if (
            input.id === 'qr-size' ||
            input.id === 'qr-margin' ||
            input.id === 'frame-padding' ||
            input.id === 'frame-border-width' ||
            input.id === 'frame-radius' ||
            input.id === 'frame-text-size'
        ) {
            valueEl.textContent = `${input.value} px`;
        } else {
            valueEl.textContent = input.value;
        }
    };

    rangeValueEls.forEach((el) => {
        const id = el.getAttribute('data-for');
        const input = id ? document.getElementById(id) : null;
        if (input) {
            syncRangeValue(input);
            input.addEventListener('input', () => syncRangeValue(input));
        }
    });

    if (gradientToggle) {
        showGradientControls(gradientToggle.value);
        gradientToggle.addEventListener('change', () => {
            showGradientControls(gradientToggle.value);
            updateQRCode();
        });
    }

    const resetStatus = () => {
        if (!statusLine) return;
        statusLine.dataset.state = 'placeholder';
        statusLine.textContent = 'Đang hiển thị ví dụ minh họa. Tùy biến nội dung, màu sắc, khung và CTA để tạo mã QR phong cách QR.io.';
    };

    const encodeQueryComponent = (value) => encodeURIComponent(value || '').replace(/%20/g, '+');

    const buildPayload = () => {
        const type = contentTypeInput?.value || 'url';
        const formData = new FormData(form);
        let data = '';
        let isValid = false;

        switch (type) {
            case 'url': {
                const url = (formData.get('url') || '').toString().trim();
                if (url.length) {
                    try {
                        const parsed = new URL(url.startsWith('http') ? url : `https://${url}`);
                        data = parsed.toString();
                        isValid = true;
                    } catch (error) {
                        data = url;
                        isValid = url.length > 0;
                    }
                }
                break;
            }
            case 'text': {
                const text = (formData.get('text') || '').toString();
                if (text.trim().length) {
                    data = text.trim();
                    isValid = true;
                }
                break;
            }
            case 'vcard': {
                const firstName = (formData.get('vcard_first_name') || '').toString().trim();
                const lastName = (formData.get('vcard_last_name') || '').toString().trim();
                const organization = (formData.get('vcard_company') || '').toString().trim();
                const title = (formData.get('vcard_title') || '').toString().trim();
                const phone = (formData.get('vcard_phone') || '').toString().trim();
                const email = (formData.get('vcard_email') || '').toString().trim();
                const website = (formData.get('vcard_website') || '').toString().trim();
                const address = (formData.get('vcard_address') || '').toString().trim();
                const note = (formData.get('vcard_note') || '').toString().trim();

                const nameLine = firstName || lastName ? `FN:${firstName} ${lastName}\nN:${lastName};${firstName};;;\n` : '';
                const orgLine = organization ? `ORG:${organization}\n` : '';
                const titleLine = title ? `TITLE:${title}\n` : '';
                const phoneLine = phone ? `TEL;TYPE=CELL:${phone}\n` : '';
                const emailLine = email ? `EMAIL:${email}\n` : '';
                const urlLine = website ? `URL:${website}\n` : '';
                const addressLine = address ? `ADR;TYPE=WORK:;;${address.replace(/\n/g, ';')};;;;\n` : '';
                const noteLine = note ? `NOTE:${note.replace(/\n/g, ' ')}\n` : '';

                data = `BEGIN:VCARD\nVERSION:3.0\n${nameLine}${titleLine}${orgLine}${phoneLine}${emailLine}${urlLine}${addressLine}${noteLine}END:VCARD`;
                isValid = Boolean(firstName || lastName || phone || email || organization);
                break;
            }
            case 'wifi': {
                const ssid = (formData.get('wifi_ssid') || '').toString();
                const pass = (formData.get('wifi_password') || '').toString();
                const security = (formData.get('wifi_security') || 'WPA').toString();
                const hidden = formData.get('wifi_hidden') ? 'true' : 'false';
                if (ssid.trim().length) {
                    const escapedSsid = ssid.replace(/([\\;,:\"])/g, '\\$1');
                    const escapedPass = pass.replace(/([\\;,:\"])/g, '\\$1');
                    data = `WIFI:T:${security};S:${escapedSsid};` + (security !== 'nopass' ? `P:${escapedPass};` : '') + `H:${hidden};;`;
                    isValid = true;
                }
                break;
            }
            case 'email': {
                const emailAddress = (formData.get('email_address') || '').toString().trim();
                const subject = (formData.get('email_subject') || '').toString();
                const body = (formData.get('email_body') || '').toString();
                if (emailAddress.length) {
                    const params = [];
                    if (subject) params.push(`subject=${encodeQueryComponent(subject)}`);
                    if (body) params.push(`body=${encodeQueryComponent(body)}`);
                    const query = params.length ? `?${params.join('&')}` : '';
                    data = `mailto:${emailAddress}${query}`;
                    isValid = true;
                }
                break;
            }
            case 'phone': {
                const phoneNumber = (formData.get('phone_number') || '').toString().trim();
                if (phoneNumber.length) {
                    data = `tel:${phoneNumber}`;
                    isValid = true;
                }
                break;
            }
            case 'sms': {
                const smsNumber = (formData.get('sms_number') || '').toString().trim();
                const smsMessage = (formData.get('sms_message') || '').toString();
                if (smsNumber.length) {
                    const body = smsMessage ? `?body=${encodeQueryComponent(smsMessage)}` : '';
                    data = `sms:${smsNumber}${body}`;
                    isValid = true;
                }
                break;
            }
            default:
                break;
        }

        if (!isValid) {
            data = placeholderData;
        }

        return { data, isValid };
    };

    const applyStatus = (state, message) => {
        if (!statusLine) return;
        statusLine.dataset.state = state;
        statusLine.textContent = message;
    };

    const getGradientOptions = () => {
        const mode = gradientToggle?.value || 'off';
        if (mode === 'off') {
            return null;
        }
        const start = document.getElementById('qr-gradient-start')?.value || '#0d47a1';
        const end = document.getElementById('qr-gradient-end')?.value || '#1976d2';
        const rotation = Number(document.getElementById('qr-gradient-rotation')?.value || 45);
        return {
            type: mode,
            rotation,
            colorStops: [
                { offset: 0, color: start },
                { offset: 1, color: end }
            ]
        };
    };

    const getLogoOptions = () => {
        const logoSizeInput = document.getElementById('qr-logo-size');
        const logoMarginInput = document.getElementById('qr-logo-margin');
        const logoBackground = document.getElementById('qr-logo-background');
        const size = Number(logoSizeInput?.value || 0.18);
        const margin = Number(logoMarginInput?.value || 0.1);
        const addBackground = Boolean(logoBackground?.checked);
        if (!logoDataURL) {
            return null;
        }
        return {
            image: logoDataURL,
            options: {
                imageSize: size,
                margin,
                crossOrigin: 'anonymous',
                hideBackgroundDots: addBackground,
                backgroundColor: addBackground ? '#ffffff' : undefined
            }
        };
    };

    const getAppearanceOptions = () => {
        const size = Number(document.getElementById('qr-size')?.value || 360);
        const margin = Number(document.getElementById('qr-margin')?.value || 20);
        const errorLevel = document.getElementById('qr-error')?.value || 'M';
        const shape = document.getElementById('qr-shape')?.value || 'rounded';
        const eyeShape = document.getElementById('qr-eye-shape')?.value || 'square';
        const color = document.getElementById('qr-foreground')?.value || '#0d47a1';
        const background = document.getElementById('qr-background')?.value || '#ffffff';
        const eyeColor = document.getElementById('qr-eye-color')?.value || color;
        const eyeDotColor = document.getElementById('qr-eye-dot-color')?.value || color;
        const gradient = getGradientOptions();
        const logo = getLogoOptions();

        return {
            size,
            margin,
            errorLevel,
            shape,
            eyeShape,
            color,
            background,
            eyeColor,
            eyeDotColor,
            gradient,
            logo,
            hasLogo: Boolean(logo?.image),
            gradientEnabled: Boolean(gradient)
        };
    };

    const getFrameOptions = () => {
        const style = document.getElementById('frame-style')?.value || 'none';
        const rawText = (document.getElementById('frame-text')?.value || '').trim();
        const uppercase = Boolean(document.getElementById('frame-uppercase')?.checked);
        const fontWeight = document.getElementById('frame-font-weight')?.value || '600';
        const backgroundColor = document.getElementById('frame-background')?.value || '#0d47a1';
        const borderColor = document.getElementById('frame-border-color')?.value || backgroundColor;
        const textColor = document.getElementById('frame-text-color')?.value || '#ffffff';
        const padding = Number(document.getElementById('frame-padding')?.value || 36);
        const borderWidth = Number(document.getElementById('frame-border-width')?.value || 0);
        const cornerRadius = Number(document.getElementById('frame-radius')?.value || 28);
        const textSize = Number(document.getElementById('frame-text-size')?.value || 20);
        const text = uppercase ? rawText.toUpperCase() : rawText;
        return {
            style,
            text,
            rawText,
            uppercase,
            fontWeight,
            backgroundColor,
            borderColor,
            textColor,
            padding,
            borderWidth,
            cornerRadius,
            textSize
        };
    };

    const updateFramePreview = (frame) => {
        if (!frameWrapper || !frameLabel) {
            return;
        }
        frameWrapper.dataset.style = frame.style || 'none';
        frameWrapper.style.setProperty('--frame-bg', frame.backgroundColor);
        frameWrapper.style.setProperty('--frame-border', frame.borderColor);
        frameWrapper.style.setProperty('--frame-text', frame.textColor);
        frameWrapper.style.setProperty('--frame-padding', `${frame.padding}px`);
        frameWrapper.style.setProperty('--frame-border-width', `${frame.borderWidth}px`);
        frameWrapper.style.setProperty('--frame-radius', `${frame.cornerRadius}px`);
        frameWrapper.style.setProperty('--frame-font-size', `${frame.textSize}px`);
        frameWrapper.style.setProperty('--frame-font-weight', frame.fontWeight);
        frameWrapper.style.setProperty('--frame-text-transform', frame.uppercase ? 'uppercase' : 'none');
        frameLabel.textContent = frame.text.length ? frame.text : 'Quét mã QR';
        frameLabel.dataset.empty = frame.text.length ? 'false' : 'true';
    };

    const buildStylingConfig = (data, appearance) => {
        const safeMargin = Math.max(0, Math.min(appearance.margin, appearance.size / 2));
        const config = {
            data,
            width: appearance.size,
            height: appearance.size,
            margin: safeMargin,
            qrOptions: {
                errorCorrectionLevel: appearance.errorLevel
            },
            dotsOptions: appearance.gradient
                ? {
                      type: appearance.shape,
                      gradient: appearance.gradient
                  }
                : {
                      type: appearance.shape,
                      color: appearance.color
                  },
            cornersSquareOptions: {
                type: appearance.eyeShape === 'dot' ? 'dot' : appearance.eyeShape,
                color: appearance.eyeColor
            },
            cornersDotOptions: {
                type: appearance.eyeShape === 'dot' ? 'dot' : 'square',
                color: appearance.eyeDotColor
            },
            backgroundOptions: {
                color: appearance.background
            }
        };
        if (appearance.logo?.image) {
            config.image = appearance.logo.image;
            config.imageOptions = {
                imageSize: appearance.logo.options.imageSize,
                margin: appearance.logo.options.margin,
                crossOrigin: appearance.logo.options.crossOrigin,
                hideBackgroundDots: appearance.logo.options.hideBackgroundDots,
                backgroundColor: appearance.logo.options.backgroundColor
            };
        }
        return config;
    };

    const scaleAppearanceForExport = (appearance, targetSize) => {
        const baseSize = appearance.size || targetSize;
        const ratio = baseSize ? targetSize / baseSize : 1;
        const scaledMargin = Math.round(Math.min(targetSize / 2, appearance.margin * ratio));
        return {
            ...appearance,
            size: targetSize,
            margin: scaledMargin
        };
    };

    const scaleFrameOptions = (frame, baseSize, targetSize) => {
        const ratio = baseSize ? targetSize / baseSize : 1;
        if (ratio === 1) {
            return { ...frame };
        }
        return {
            ...frame,
            padding: Math.round(frame.padding * ratio),
            borderWidth: Math.max(0, Math.round(frame.borderWidth * ratio)),
            cornerRadius: Math.round(frame.cornerRadius * ratio),
            textSize: Math.max(8, Math.round(frame.textSize * ratio))
        };
    };

    const computeFrameMetrics = (qrSize, frame) => {
        const hasFrame = frame.style && frame.style !== 'none';
        const text = frame.text || '';
        const hasText = hasFrame && text.length > 0;
        const labelPadding = hasText ? Math.round(frame.textSize * 0.4) : 0;
        const labelHeightRaw = hasText ? frame.textSize + labelPadding * 2 : 0;
        const margin = hasFrame ? frame.padding + frame.borderWidth : 0;
        const baseWidth = qrSize + margin * 2;
        const baseHeight = qrSize + margin * 2;
        let width = baseWidth;
        let height = baseHeight;
        let qrX = margin;
        let qrY = margin;
        let labelTop = hasText ? baseHeight - labelHeightRaw : null;
        let labelHeight = hasText ? labelHeightRaw : 0;

        if (frame.style === 'label' && hasText) {
            labelTop = baseHeight;
            height = baseHeight + labelHeightRaw;
        } else if (frame.style === 'circle') {
            width = baseWidth;
            const extraSpace = hasText ? labelHeightRaw + labelPadding : 0;
            height = baseWidth + extraSpace;
            qrX = margin;
            qrY = margin;
            if (hasText) {
                labelTop = baseWidth;
                labelHeight = extraSpace;
            }
        } else {
            height = baseHeight;
        }

        if (!hasText) {
            labelTop = null;
            labelHeight = 0;
        }

        return {
            hasFrame,
            hasText,
            text,
            width,
            height,
            qrX,
            qrY,
            baseWidth,
            baseHeight,
            margin,
            borderWidth: hasFrame ? frame.borderWidth : 0,
            radius: hasFrame ? frame.cornerRadius : 0,
            labelTop,
            labelHeight,
            labelPadding,
            textSize: frame.textSize,
            textColor: frame.textColor,
            backgroundColor: frame.backgroundColor,
            borderColor: frame.borderColor,
            fontWeight: frame.fontWeight,
            style: frame.style
        };
    };

    const drawRoundedRect = (ctx, x, y, width, height, radius) => {
        const r = Math.max(0, Math.min(radius, Math.min(width, height) / 2));
        ctx.beginPath();
        ctx.moveTo(x + r, y);
        ctx.lineTo(x + width - r, y);
        ctx.quadraticCurveTo(x + width, y, x + width, y + r);
        ctx.lineTo(x + width, y + height - r);
        ctx.quadraticCurveTo(x + width, y + height, x + width - r, y + height);
        ctx.lineTo(x + r, y + height);
        ctx.quadraticCurveTo(x, y + height, x, y + height - r);
        ctx.lineTo(x, y + r);
        ctx.quadraticCurveTo(x, y, x + r, y);
        ctx.closePath();
    };

    const loadSvgImage = (svgText) => {
        return new Promise((resolve, reject) => {
            const blob = new Blob([svgText], { type: 'image/svg+xml' });
            const url = URL.createObjectURL(blob);
            const image = new Image();
            image.onload = () => {
                URL.revokeObjectURL(url);
                resolve(image);
            };
            image.onerror = () => {
                URL.revokeObjectURL(url);
                reject(new Error('Không thể tải hình ảnh SVG để xuất.'));
            };
            image.src = url;
        });
    };

    const canvasToBlob = (canvas, mimeType = 'image/png') => {
        return new Promise((resolve, reject) => {
            canvas.toBlob((blob) => {
                if (!blob) {
                    reject(new Error('Không thể tạo blob từ canvas.'));
                    return;
                }
                resolve(blob);
            }, mimeType);
        });
    };

    const composeFrameCanvas = (image, qrSize, frame) => {
        const metrics = computeFrameMetrics(qrSize, frame);
        const canvas = document.createElement('canvas');
        canvas.width = Math.ceil(metrics.width);
        canvas.height = Math.ceil(metrics.height);
        const ctx = canvas.getContext('2d');
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        if (metrics.hasFrame) {
            ctx.save();
            ctx.fillStyle = metrics.backgroundColor;
            ctx.strokeStyle = metrics.borderColor;
            ctx.lineWidth = metrics.borderWidth;
            if (metrics.style === 'circle') {
                const diameter = metrics.baseWidth;
                const radius = Math.max(0, (diameter - metrics.borderWidth) / 2);
                const center = diameter / 2;
                ctx.beginPath();
                ctx.arc(center, center, radius, 0, Math.PI * 2);
                ctx.closePath();
                ctx.fill();
                if (metrics.borderWidth > 0) {
                    ctx.stroke();
                }
                if (metrics.hasText && metrics.labelHeight > 0) {
                    const rectX = metrics.borderWidth / 2;
                    const rectY = diameter;
                    const rectWidth = diameter - metrics.borderWidth;
                    const rectHeight = metrics.labelHeight;
                    ctx.fillRect(rectX, rectY, rectWidth, rectHeight);
                    if (metrics.borderWidth > 0) {
                        ctx.strokeRect(rectX, rectY, rectWidth, rectHeight);
                    }
                }
            } else {
                const rectWidth = (metrics.style === 'label' ? metrics.width : metrics.baseWidth) - metrics.borderWidth;
                const rectHeight = (metrics.style === 'label' ? metrics.height : metrics.baseHeight) - metrics.borderWidth;
                const rectX = metrics.borderWidth / 2;
                const rectY = metrics.borderWidth / 2;
                drawRoundedRect(ctx, rectX, rectY, rectWidth, rectHeight, metrics.radius);
                ctx.fill();
                if (metrics.borderWidth > 0) {
                    ctx.stroke();
                }
            }
            ctx.restore();
        }

        ctx.drawImage(image, metrics.qrX, metrics.qrY, qrSize, qrSize);

        if (metrics.hasFrame && metrics.hasText && metrics.labelHeight > 0 && metrics.labelTop !== null) {
            ctx.font = `${metrics.fontWeight} ${metrics.textSize}px 'Inter', 'Helvetica Neue', Arial, sans-serif`;
            ctx.fillStyle = metrics.textColor;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            const textY = metrics.labelTop + metrics.labelHeight / 2;
            ctx.fillText(metrics.text, metrics.width / 2, textY);
        }

        return { canvas, metrics };
    };

    const composeFrameSvg = (svgText, qrSize, frame) => {
        const metrics = computeFrameMetrics(qrSize, frame);
        const parser = new DOMParser();
        const baseDoc = parser.parseFromString(svgText, 'image/svg+xml');
        const baseSvg = baseDoc.documentElement;
        const impl = document.implementation;
        const doc = impl.createDocument('http://www.w3.org/2000/svg', 'svg', null);
        const ns = 'http://www.w3.org/2000/svg';
        const root = doc.documentElement;
        root.setAttribute('xmlns', ns);
        root.setAttribute('viewBox', `0 0 ${metrics.width} ${metrics.height}`);
        root.setAttribute('width', `${metrics.width}`);
        root.setAttribute('height', `${metrics.height}`);

        if (metrics.hasFrame) {
            if (metrics.style === 'circle') {
                const circle = doc.createElementNS(ns, 'circle');
                const diameter = metrics.baseWidth;
                const radius = Math.max(0, (diameter - metrics.borderWidth) / 2);
                circle.setAttribute('cx', `${diameter / 2}`);
                circle.setAttribute('cy', `${diameter / 2}`);
                circle.setAttribute('r', `${radius}`);
                circle.setAttribute('fill', metrics.backgroundColor);
                if (metrics.borderWidth > 0) {
                    circle.setAttribute('stroke', metrics.borderColor);
                    circle.setAttribute('stroke-width', `${metrics.borderWidth}`);
                }
                root.appendChild(circle);
                if (metrics.hasText && metrics.labelHeight > 0) {
                    const rect = doc.createElementNS(ns, 'rect');
                    rect.setAttribute('x', `${metrics.borderWidth / 2}`);
                    rect.setAttribute('y', `${metrics.baseWidth}`);
                    rect.setAttribute('width', `${diameter - metrics.borderWidth}`);
                    rect.setAttribute('height', `${metrics.labelHeight}`);
                    rect.setAttribute('fill', metrics.backgroundColor);
                    if (metrics.borderWidth > 0) {
                        rect.setAttribute('stroke', metrics.borderColor);
                        rect.setAttribute('stroke-width', `${metrics.borderWidth}`);
                    }
                    root.appendChild(rect);
                }
            } else {
                const rect = doc.createElementNS(ns, 'rect');
                const rectWidth = (metrics.style === 'label' ? metrics.width : metrics.baseWidth) - metrics.borderWidth;
                const rectHeight = (metrics.style === 'label' ? metrics.height : metrics.baseHeight) - metrics.borderWidth;
                const rectX = metrics.borderWidth / 2;
                const rectY = metrics.borderWidth / 2;
                rect.setAttribute('x', `${rectX}`);
                rect.setAttribute('y', `${rectY}`);
                rect.setAttribute('width', `${rectWidth}`);
                rect.setAttribute('height', `${rectHeight}`);
                rect.setAttribute('fill', metrics.backgroundColor);
                if (metrics.radius > 0) {
                    const radius = Math.min(metrics.radius, Math.min(rectWidth, rectHeight) / 2);
                    rect.setAttribute('rx', `${radius}`);
                    rect.setAttribute('ry', `${radius}`);
                }
                if (metrics.borderWidth > 0) {
                    rect.setAttribute('stroke', metrics.borderColor);
                    rect.setAttribute('stroke-width', `${metrics.borderWidth}`);
                }
                root.appendChild(rect);
            }
        }

        baseSvg.setAttribute('x', `${metrics.qrX}`);
        baseSvg.setAttribute('y', `${metrics.qrY}`);
        baseSvg.setAttribute('width', `${qrSize}`);
        baseSvg.setAttribute('height', `${qrSize}`);
        root.appendChild(doc.importNode(baseSvg, true));

        if (metrics.hasFrame && metrics.hasText && metrics.labelHeight > 0 && metrics.labelTop !== null) {
            const textEl = doc.createElementNS(ns, 'text');
            textEl.textContent = metrics.text;
            textEl.setAttribute('fill', metrics.textColor);
            textEl.setAttribute('font-size', `${metrics.textSize}`);
            textEl.setAttribute('font-weight', metrics.fontWeight);
            textEl.setAttribute('font-family', 'Inter, Arial, sans-serif');
            textEl.setAttribute('text-anchor', 'middle');
            textEl.setAttribute('dominant-baseline', 'middle');
            textEl.setAttribute('x', `${metrics.width / 2}`);
            textEl.setAttribute('y', `${metrics.labelTop + metrics.labelHeight / 2}`);
            root.appendChild(textEl);
        }

        const serializer = new XMLSerializer();
        return `<?xml version="1.0" encoding="UTF-8"?>${serializer.serializeToString(root)}`;
    };

    const downloadBlob = (blob, filename) => {
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = filename;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
    };

    const downloadText = (text, filename, mimeType) => {
        const blob = new Blob([text], { type: mimeType });
        downloadBlob(blob, filename);
    };

    const exportAndDownload = async (format, sizeOverride) => {
        const payload = buildPayload();
        const { data, isValid } = payload;
        if (!isValid) {
            applyStatus('placeholder', sizeOverride ? 'Nhập nội dung trước khi xuất poster.' : 'Vui lòng nhập nội dung riêng trước khi tải xuống.');
            return null;
        }
        const appearance = getAppearanceOptions();
        const frame = getFrameOptions();
        const targetSize = sizeOverride || appearance.size;
        const scaledAppearance = scaleAppearanceForExport(appearance, targetSize);
        const options = buildStylingConfig(data, scaledAppearance);
        const exportQr = new QRCodeStyling({ ...options, type: 'svg' });
        const svgBlob = await exportQr.getRawData('svg');
        const svgText = await svgBlob.text();
        const scaledFrame = scaleFrameOptions(frame, appearance.size, targetSize);

        if (format === 'svg') {
            const finalSvg = composeFrameSvg(svgText, targetSize, scaledFrame);
            downloadText(finalSvg, `qr-studio-${Date.now()}.svg`, 'image/svg+xml');
            return 'Tải SVG thành công!';
        }

        const image = await loadSvgImage(svgText);
        const { canvas } = composeFrameCanvas(image, targetSize, scaledFrame);

        if (format === 'png') {
            const blob = await canvasToBlob(canvas);
            const baseName = sizeOverride ? `qr-studio-${sizeOverride}` : 'qr-studio-png';
            downloadBlob(blob, `${baseName}-${Date.now()}.png`);
            return sizeOverride ? `Xuất PNG ${sizeOverride}px thành công!` : 'Tải PNG thành công!';
        }

        if (format === 'pdf') {
            if (!jsPDF) {
                throw new Error('Thiếu thư viện jsPDF để xuất PDF.');
            }
            const orientation = canvas.width >= canvas.height ? 'landscape' : 'portrait';
            const pdf = new jsPDF({ orientation, unit: 'px', format: [canvas.width, canvas.height] });
            pdf.addImage(canvas.toDataURL('image/png'), 'PNG', 0, 0, canvas.width, canvas.height);
            pdf.save(`qr-studio-${Date.now()}.pdf`);
            return 'Tải PDF thành công!';
        }

        return null;
    };

    const hexToRgb = (value) => {
        if (!value) {
            return { r: 0, g: 0, b: 0 };
        }
        const normalized = value.replace('#', '');
        const hex = normalized.length === 3
            ? normalized.split('').map((char) => char + char).join('')
            : normalized.padEnd(6, '0');
        const bigint = parseInt(hex, 16);
        return {
            r: (bigint >> 16) & 255,
            g: (bigint >> 8) & 255,
            b: bigint & 255
        };
    };

    const rgbToPs = ({ r, g, b }) => {
        const normalize = (component) => Math.max(0, Math.min(1, component / 255));
        return [normalize(r), normalize(g), normalize(b)]
            .map((component) => component.toFixed(4))
            .join(' ');
    };

    const buildEpsContent = (data, options) => {
        if (typeof window.qrcode === 'undefined') {
            throw new Error('Thiếu thư viện tạo EPS');
        }

        const { size, margin, errorLevel, color, background } = options;
        const qr = window.qrcode(0, errorLevel);
        qr.addData(data);
        qr.make();
        const moduleCount = qr.getModuleCount();
        const effectiveMargin = Math.max(0, Math.min(margin, size / 2));
        const drawableSize = size - effectiveMargin * 2;
        const scale = drawableSize / moduleCount;
        const fgColor = rgbToPs(hexToRgb(color));
        const bgColor = rgbToPs(hexToRgb(background));

        const lines = [];
        lines.push('%!PS-Adobe-3.0 EPSF-3.0');
        lines.push('%%Creator: QR Studio EPS Export');
        lines.push(`%%BoundingBox: 0 0 ${size} ${size}`);
        lines.push('%%LanguageLevel: 2');
        lines.push('%%Pages: 1');
        lines.push('%%EndComments');
        lines.push('gsave');
        lines.push(`${bgColor} setrgbcolor`);
        lines.push(`0 0 ${size} ${size} rectfill`);
        lines.push('grestore');
        lines.push(`${fgColor} setrgbcolor`);

        for (let row = 0; row < moduleCount; row += 1) {
            for (let col = 0; col < moduleCount; col += 1) {
                if (!qr.isDark(row, col)) {
                    continue;
                }
                const x = effectiveMargin + col * scale;
                const y = effectiveMargin + (moduleCount - row - 1) * scale;
                lines.push(`${x.toFixed(3)} ${y.toFixed(3)} ${scale.toFixed(3)} ${scale.toFixed(3)} rectfill`);
            }
        }

        lines.push('showpage');
        lines.push('%%EOF');
        return lines.join('\n');
    };

    const downloadEpsFile = async (data, appearance) => {
        const epsContent = buildEpsContent(data, appearance);
        const blob = new Blob([epsContent], { type: 'application/postscript' });
        downloadBlob(blob, `qr-studio-eps-${Date.now()}.eps`);
    };

    const switchContentType = (target) => {
        contentTabs.forEach((tab) => {
            const isActive = tab.getAttribute('data-target') === target;
            tab.classList.toggle('is-active', isActive);
            tab.setAttribute('aria-selected', String(isActive));
        });
        panels.forEach((panel) => {
            const isActive = panel.dataset.type === target;
            panel.classList.toggle('is-active', isActive);
            panel.setAttribute('aria-hidden', String(!isActive));
        });
        if (contentTypeInput) {
            contentTypeInput.value = target;
        }
        updateQRCode();
    };

    const applyTemplate = (key, options = {}) => {
        const { silent = false } = options;
        const template = templates[key];
        if (!template) {
            return;
        }
        const setValue = (id, value) => {
            const input = document.getElementById(id);
            if (!input) return;
            if (input.type === 'checkbox') {
                input.checked = Boolean(value);
            } else {
                input.value = value;
            }
            if (input.type === 'range') {
                syncRangeValue(input);
            }
        };

        const { appearance, frame } = template;
        if (appearance) {
            setValue('qr-shape', appearance.shape);
            setValue('qr-eye-shape', appearance.eyeShape);
            setValue('qr-error', appearance.errorLevel);
            setValue('qr-foreground', appearance.foreground);
            setValue('qr-eye-color', appearance.eyeColor);
            setValue('qr-eye-dot-color', appearance.eyeDotColor);
            setValue('qr-background', appearance.background);
            if (typeof appearance.gradientMode !== 'undefined' && gradientToggle) {
                gradientToggle.value = appearance.gradientMode;
                showGradientControls(appearance.gradientMode);
                if (appearance.gradientMode !== 'off') {
                    setValue('qr-gradient-start', appearance.gradientStart);
                    setValue('qr-gradient-end', appearance.gradientEnd);
                    setValue('qr-gradient-rotation', appearance.gradientRotation);
                }
            }
        }

        if (frame) {
            setValue('frame-style', frame.style);
            setValue('frame-background', frame.backgroundColor);
            setValue('frame-border-color', frame.borderColor);
            setValue('frame-text-color', frame.textColor);
            setValue('frame-padding', frame.padding);
            setValue('frame-border-width', frame.borderWidth);
            setValue('frame-radius', frame.cornerRadius);
            setValue('frame-text-size', frame.textSize);
            const textInput = document.getElementById('frame-text');
            if (textInput) {
                textInput.value = frame.rawText || frame.text || '';
            }
            const uppercaseInput = document.getElementById('frame-uppercase');
            if (uppercaseInput) {
                uppercaseInput.checked = Boolean(frame.uppercase);
            }
            const fontWeightInput = document.getElementById('frame-font-weight');
            if (fontWeightInput) {
                fontWeightInput.value = frame.fontWeight || '600';
            }
            ['frame-padding', 'frame-border-width', 'frame-radius', 'frame-text-size'].forEach((id) => {
                const input = document.getElementById(id);
                if (input) {
                    syncRangeValue(input);
                }
            });
        }

        templateButtons.forEach((button) => {
            const isActive = button.dataset.template === key;
            button.classList.toggle('is-active', isActive);
            button.setAttribute('aria-pressed', isActive ? 'true' : 'false');
        });

        updateQRCode();
        if (!silent) {
            applyStatus('info', `Đã áp dụng mẫu ${template.label}. Bạn có thể tiếp tục tinh chỉnh chi tiết.`);
        }
    };

    const updateQRCode = () => {
        const { data, isValid } = buildPayload();
        const appearance = getAppearanceOptions();
        const frame = getFrameOptions();
        const config = buildStylingConfig(data, appearance);
        qrCode.update(config);
        updateFramePreview(frame);
        if (isValid) {
            if (isDemoMode) {
                applyStatus('info', 'Đây là bản demo tham khảo. Bạn có thể chỉnh sửa bất kỳ trường nào để tạo mã QR riêng.');
            } else {
                applyStatus('ready', 'Mã QR đã sẵn sàng. Hãy tải xuống và thử quét ngay!');
            }
        } else {
            applyStatus('placeholder', 'Nhập thông tin để tạo mã QR cá nhân hóa của bạn.');
        }
    };

    const bootstrapDemoIfNeeded = () => {
        const params = new URLSearchParams(window.location.search);
        if (!params.has('demo')) {
            return;
        }

        isDemoMode = true;
        const seeds = {
            url: {
                'url-input': 'https://qrstudio.vn/demo-trai-nghiem'
            },
            text: {
                'text-input': 'Chào mừng bạn đến với QR Studio! Đây là ví dụ nội dung văn bản có thể quét nhanh.'
            },
            vcard: {
                'vcard-first-name': 'Linh',
                'vcard-last-name': 'Nguyễn',
                'vcard-title': 'Giám đốc Sáng tạo',
                'vcard-company': 'QR Studio',
                'vcard-phone': '+84 912 345 678',
                'vcard-email': 'linh.nguyen@qrstudio.vn',
                'vcard-website': 'https://qrstudio.vn',
                'vcard-address': '18 Nguyễn Đình Chiểu, Quận 1, TP.HCM',
                'vcard-note': 'Hẹn gặp bạn tại Tech Expo 2025!'
            },
            wifi: {
                'wifi-ssid': 'QRStudio Guest',
                'wifi-password': 'QR2025!demo',
                'wifi-security': 'WPA',
                'wifi-hidden': false
            },
            email: {
                'email-address': 'hello@qrstudio.vn',
                'email-subject': 'Đăng ký tư vấn QR miễn phí',
                'email-body': 'Xin chào QR Studio, tôi muốn được tư vấn gói triển khai QR cho chiến dịch sắp tới.'
            },
            phone: {
                'phone-number': '+84 28 7300 1234'
            },
            sms: {
                'sms-number': '+84 912 345 678',
                'sms-message': 'Tôi quan tâm đến giải pháp QR của QR Studio.'
            }
        };

        const requestedType = (params.get('type') || 'vcard').toLowerCase();
        const fallbackType = seeds[requestedType] ? requestedType : 'vcard';
        if (contentTypeInput && contentTypeInput.value !== fallbackType) {
            switchContentType(fallbackType);
        }

        const setValue = (id, value) => {
            const input = document.getElementById(id);
            if (!input) return;
            if (input.type === 'checkbox') {
                input.checked = Boolean(value);
            } else {
                input.value = value;
            }
            if (input.type === 'range') {
                syncRangeValue(input);
            }
        };

        const selectedSeed = seeds[fallbackType];
        Object.entries(selectedSeed).forEach(([id, value]) => {
            setValue(id, value);
        });

        const requestedTemplate = params.get('template');
        const normalizedTemplate = requestedTemplate ? requestedTemplate.toLowerCase() : '';
        const templateKey = normalizedTemplate && Object.prototype.hasOwnProperty.call(templates, normalizedTemplate)
            ? normalizedTemplate
            : 'business';
        applyTemplate(templateKey, { silent: true });

        const frameSection = document.querySelector('[data-frame-wrapper]');
        if (frameSection) {
            frameSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
    };

    contentTabs.forEach((tab) => {
        tab.addEventListener('click', () => {
            isDemoMode = false;
            const target = tab.getAttribute('data-target');
            if (!target) return;
            switchContentType(target);
        });
    });

    form.addEventListener('input', (event) => {
        const target = event.target;
        if (target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement || target instanceof HTMLSelectElement) {
            isDemoMode = false;
            if (target.type === 'range') {
                syncRangeValue(target);
            }
            updateQRCode();
        }
    });

    form.addEventListener('submit', (event) => {
        event.preventDefault();
        updateQRCode();
    });

    downloadButtons.forEach((button) => {
        button.addEventListener('click', async () => {
            const format = button.getAttribute('data-download');
            if (!format) return;
            if (format === 'eps') {
                const payload = buildPayload();
                if (!payload.isValid) {
                    applyStatus('placeholder', 'Vui lòng nhập nội dung riêng trước khi tải xuống.');
                    return;
                }
                applyStatus('info', 'Đang chuẩn bị file EPS vector...');
                try {
                    const appearance = getAppearanceOptions();
                    const scaledAppearance = scaleAppearanceForExport(appearance, appearance.size);
                    const frame = getFrameOptions();
                    await downloadEpsFile(payload.data, scaledAppearance);
                    const notices = [];
                    if (appearance.gradientEnabled) {
                        notices.push('màu gradient');
                    }
                    if (appearance.hasLogo) {
                        notices.push('logo');
                    }
                    if (frame.style !== 'none' || frame.text.length) {
                        notices.push('khung/CTA');
                    }
                    const suffix = notices.length
                        ? ` (EPS giản lược ${notices.join(' và ')} để giữ định dạng vector thuần).`
                        : '.';
                    applyStatus(notices.length ? 'info' : 'ready', `Đã tải EPS vector thành công${suffix}`);
                } catch (error) {
                    console.error(error);
                    applyStatus('error', 'Không thể tải file. Vui lòng thử lại.');
                }
                return;
            }

            applyStatus('info', 'Đang chuẩn bị file tải xuống...');
            try {
                const message = await exportAndDownload(format, undefined);
                if (message) {
                    applyStatus('ready', message);
                }
            } catch (error) {
                console.error(error);
                applyStatus('error', 'Không thể tải file. Vui lòng thử lại.');
            }
        });
    });

    presetButtons.forEach((button) => {
        button.addEventListener('click', async () => {
            isDemoMode = false;
            const presetSize = Number(button.getAttribute('data-preset') || 0);
            if (!presetSize) return;
            applyStatus('info', `Đang chuẩn bị file PNG ${presetSize}px...`);
            try {
                const message = await exportAndDownload('png', presetSize);
                if (message) {
                    applyStatus('ready', message);
                }
            } catch (error) {
                console.error(error);
                applyStatus('error', 'Không thể xuất file kích thước lớn.');
            }
        });
    });

    templateButtons.forEach((button) => {
        button.addEventListener('click', () => {
            isDemoMode = false;
            const key = button.getAttribute('data-template');
            if (!key) return;
            applyTemplate(key);
        });
    });

    if (logoInput) {
        logoInput.addEventListener('change', () => {
            const file = logoInput.files?.[0];
            if (!file) {
                isDemoMode = false;
                logoDataURL = '';
                updateQRCode();
                return;
            }
            if (!file.type.startsWith('image/')) {
                applyStatus('error', 'Vui lòng chọn định dạng hình ảnh (PNG, SVG hoặc JPEG).');
                logoInput.value = '';
                return;
            }
            const reader = new FileReader();
            reader.onload = () => {
                logoDataURL = typeof reader.result === 'string' ? reader.result : '';
                updateQRCode();
            };
            reader.onerror = () => {
                applyStatus('error', 'Không thể đọc file logo.');
            };
            reader.readAsDataURL(file);
        });
    }

    if (clearLogoButton) {
        clearLogoButton.addEventListener('click', () => {
            isDemoMode = false;
            logoDataURL = '';
            if (logoInput) {
                logoInput.value = '';
            }
            updateQRCode();
        });
    }

    if (resetButton) {
        resetButton.addEventListener('click', () => {
            isDemoMode = false;
            form.reset();
            logoDataURL = '';
            switchContentType('url');
            rangeValueEls.forEach((el) => {
                const id = el.getAttribute('data-for');
                const input = id ? document.getElementById(id) : null;
                if (input) {
                    syncRangeValue(input);
                }
            });
            templateButtons.forEach((button) => {
                button.classList.remove('is-active');
                button.setAttribute('aria-pressed', 'false');
            });
            showGradientControls(gradientToggle?.value || 'off');
            resetStatus();
            updateQRCode();
        });
    }

    contentTabs.forEach((tab) => {
        const isActive = tab.classList.contains('is-active');
        tab.setAttribute('aria-selected', String(isActive));
    });
    panels.forEach((panel) => {
        const isActive = panel.classList.contains('is-active');
        panel.setAttribute('aria-hidden', String(!isActive));
    });

    resetStatus();
    bootstrapDemoIfNeeded();
    updateQRCode();
})();
