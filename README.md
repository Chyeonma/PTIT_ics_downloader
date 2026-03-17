# PTIT Schedule Export 📅

> Chrome Extension giúp xuất thời khóa biểu từ hệ thống UIS PTIT thành file ICS — dễ dàng import vào Google Calendar, Apple Calendar, Outlook,...

## ✨ Tính năng

- 📥 Xuất thời khóa biểu PTIT thành file `.ics` chỉ với 1 click
- 📆 Tương thích với Google Calendar, Apple Calendar, Outlook, và các ứng dụng lịch khác
- 🔒 Không lưu trữ hay gửi dữ liệu ra bên ngoài — mọi thứ xử lý ngay trên trình duyệt
- ⚡ Nhanh, gọn, không cần cấu hình

## 🚀 Cài đặt

### Cài từ mã nguồn (Developer Mode)

1. Tải hoặc clone repo này:
   ```bash
   git clone https://github.com/<your-username>/ptit-schedule-export.git
   ```
2. Mở Chrome, vào `chrome://extensions/`
3. Bật **Developer mode** (góc phải trên)
4. Nhấn **Load unpacked** và chọn thư mục vừa clone

## 📖 Hướng dẫn sử dụng

1. Đăng nhập vào [UIS PTIT](https://uis.ptithcm.edu.vn/) trên trình duyệt Chrome
2. Vào trang **Thời khóa biểu**
3. Nhấn vào icon extension **PTIT Export** trên thanh toolbar
4. Nhấn nút **📥 Tải ICS**
5. File `LichHoc_PTIT.ics` sẽ được tải xuống — import vào ứng dụng lịch của bạn!

## 🛠️ Công nghệ

- **Chrome Extension Manifest V3**
- **Vanilla JavaScript** — không framework, không dependency
- **ICS (iCalendar)** format chuẩn RFC 5545

## 📁 Cấu trúc dự án

```
├── manifest.json   # Cấu hình Chrome Extension
├── popup.html      # Giao diện popup
├── popup.js        # Logic xuất thời khóa biểu → ICS
├── icon.jpg        # Icon extension
├── LICENSE         # Giấy phép MIT
└── README.md       # File này
```

## 🤝 Đóng góp

Mọi đóng góp đều được hoan nghênh! Nếu bạn muốn cải thiện extension:

1. Fork repo này
2. Tạo branch mới: `git checkout -b feature/ten-tinh-nang`
3. Commit thay đổi: `git commit -m "Thêm tính năng X"`
4. Push lên branch: `git push origin feature/ten-tinh-nang`
5. Tạo Pull Request

## 📝 License

Dự án này được phát hành dưới giấy phép [MIT License](LICENSE).

---

Made with ❤️ for PTIT students
