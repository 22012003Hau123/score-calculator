# 🎴 Tính Tổng Tiền - Progressive Web App

Ứng dụng tính điểm cho 4 người chơi với hỗ trợ offline và responsive trên mọi thiết bị.

## ✨ Tính năng

- 📱 **Responsive**: Tự động điều chỉnh cho mobile/tablet/desktop
- 🔌 **Offline**: Hoạt động không cần internet sau khi tải lần đầu
- 💾 **Tự động lưu**: Dữ liệu được lưu tự động vào localStorage
- 🎴 **4 người chơi**: Icon bài (♥ ♦ ♣ ♠)
- 📊 **Lịch sử**: Theo dõi từng turn
- ↶ **Undo**: Xóa turn cuối nếu sai

## 🌐 Deploy lên GitHub Pages (Miễn phí, Luôn online)

### Bước 1: Tạo Repository trên GitHub

1. Vào [github.com](https://github.com) và đăng nhập
2. Click **New repository** (hoặc dấu `+` góc trên bên phải → **New repository**)
3. Đặt tên repository: `score-calculator` (hoặc tên bạn muốn)
4. Chọn **Public**
5. Click **Create repository**

### Bước 2: Upload files lên GitHub

**Cách 1: Dùng Git (Terminal)**

```bash
cd /home/hault/BaiVo/web
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/USERNAME/score-calculator.git
git push -u origin main
```

*(Thay `USERNAME` bằng tên GitHub của bạn)*

**Cách 2: Upload trực tiếp trên GitHub**

1. Vào repository vừa tạo
2. Click **Add file** → **Upload files**
3. Kéo thả tất cả files trong `/home/hault/BaiVo/web/`
4. Click **Commit changes**

### Bước 3: Bật GitHub Pages

1. Vào repository → Click **Settings**
2. Sidebar bên trái → Click **Pages**
3. Ở mục **Source**:
   - Branch: chọn **main**
   - Folder: chọn **/ (root)**
4. Click **Save**
5. Đợi 1-2 phút, refresh trang

✅ **Xong!** Link sẽ là: `https://USERNAME.github.io/score-calculator/`

## 📱 Cài đặt như App trên điện thoại

### Android (Chrome)
1. Mở link web app trên Chrome
2. Click **3 chấm** (góc phải) → **Add to Home screen**
3. Đặt tên và click **Add**

### iOS (Safari)
1. Mở link web app trên Safari
2. Click **Share** button (hình mũi tên lên)
3. Chọn **Add to Home Screen**
4. Đặt tên và click **Add**

## 🧪 Test trên localhost

```bash
cd /home/hault/BaiVo/web
python3 -m http.server 8000
```

Mở browser: `http://localhost:8000`

## 📂 Cấu trúc Files

```
web/
├── index.html          # Main HTML
├── style.css           # Styles (responsive)
├── app.js              # Game logic
├── manifest.json       # PWA config
├── service-worker.js   # Offline support
├── icon-192.png        # Icon 192x192
├── icon-512.png        # Icon 512x512
└── README.md           # This file
```

## 🎮 Cách chơi

1. **Mỗi turn** = 4 người đều chơi 1 lần
2. **Mỗi nút** (1,2,3,4) chỉ được dùng 1 lần mỗi turn
3. Nút bị tắt sau khi bấm → Bật lại khi turn mới
4. **XÓA TURN CUỐI**: Undo turn vừa chơi
5. **RESET TẤT CẢ**: Về lại từ đầu

## 🔧 Tùy chỉnh

- **Đổi màu**: Sửa trong `style.css`
- **Đổi tên mặc định**: Sửa trong `app.js` (dòng 3-6)
- **Đổi điểm**: Sửa `BUTTON_VALUES` trong `app.js`

## 📞 Hỗ trợ

Các tính năng:
- ✅ Responsive mobile/tablet/desktop
- ✅ Offline mode (PWA)
- ✅ Auto-save to localStorage
- ✅ Install as app
- ✅ No server needed
- ✅ 100% free hosting on GitHub Pages
