# Kentop Sports (`kentop.sports`) · Quản Lý Sự Nghiệp Thể Thao Đa Bộ Môn 🏆

**Kentop Sports** là tựa game mô phỏng quản lý sự nghiệp thể thao đa bộ môn (**Bóng Đá · Bóng Rổ · Esports LMHT**) hoàn toàn miễn phí, không quảng cáo, chạy trực tiếp trên **Trình duyệt Web**, **Windows (`.exe` / `.msi`)** và **Android (`.apk`)** nhờ nền tảng **Rust + Tauri v2**.

---

## 🌟 3 Bộ Môn Thi Đấu & Động Cơ Mô Phỏng Chuyên Biệt

### 1. ⚽ Bóng Đá (`kentop.football`)
- **Giải đấu:** Ngoại Hạng Anh (20 CLB · 38 vòng) & V-League Việt Nam (8 CLB · 14 vòng).
- **Sân cỏ 2D 60 FPS:** 22 cầu thủ + bóng, chỉ số `xG` thời gian thực, thay người trực tiếp, tiếng hét đường biên và chấm điểm MOTM.
- **Thẻ Bài Thế Trận (Tactical Momentum Cards):** *Tiki-Taka Overload*, *Gegenpress Thần Tốc*, *Bê Tông Catenaccio*, *Bàn Tay Vàng Fergie Time*.

### 2. 🏀 Bóng Rổ (`kentop.basketball`)
- **Giải đấu:** Kentop Pro Basketball quy tụ **NBA & VBA** (Los Angeles Gold, Golden Bay Warriors, Boston Shamrocks, Denver Peaks, Miami Blaze, Milwaukee Stags, Saigon Heat, Hanoi Buffaloes).
- **Sàn gỗ 2D 5v5 (4 Hiệp · 48 phút):** Vạch 3 điểm, khu vực bảng rổ, ném 3 điểm, úp rổ, hiệu suất `FG%`, còi `buzzer` và vòng **Playoffs Top 4** tranh cúp cuối mùa.
- **Chiến thuật Bóng rổ:** *Small Ball*, *Twin Towers*, *Pace & Space*, *Grit & Grind* cùng thẻ *Run & Gun*, *Full-Court Press*, *Zone Defense*, *Clutch Time*.

### 3. 🎮 Esports — Liên Minh Huyền Thoại (`kentop.esports`)
- **Giải đấu:** Kentop Worlds Series quy tụ **LCK, LPL, LEC & VCS** (T1 Legends, Gen.G Titans, Bilibili Stars, G2 Samurai, GAM Esports, Team Whales, Vikings Esports, Fnatic Wolves).
- **Giai đoạn Cấm / Chọn (Ban/Pick Draft):** Lựa chọn lượt Cấm đối thủ và Đội hình chiến thuật trước khi bước vào Summoner's Rift.
- **Bản đồ Summoner's Rift 2D 5v5:** 3 đường (Top/Mid/Bot), dòng sông, hang Rồng & Baron Nashor, theo dõi Điểm Hạ Gục (Kills), Tổng Vàng, Rồng, bảng **KDA Box Score** sau trận và **Playoffs Top 4**.

---

## 🚀 Tính Năng Nổi Bật Khác

- **Trang chủ Giới thiệu & Logo SVG:** Thiết kế giao diện tối hiện đại với phông chữ tiếng Việt sắc nét (**Be Vietnam Pro** & **Chakra Petch**), hỗ trợ tiếp tục sự nghiệp nhanh chóng.
- **Thanh Tốc Độ Trận Đấu (`1x · 2x · 4x · Tạm dừng`):** Linh hoạt điều chỉnh tốc độ mô phỏng trận đấu 2D hoặc tua nhanh tới kết quả.
- **Chỉ Số Dự Đoán Trận Đấu (Pre-Match Prediction):** Thanh tỷ lệ Thắng / Hòa / Thua (%) và dự đoán tỉ số trước giờ bóng lăn.
- **Xây Dựng Cơ Sở Vật Chất (5 Hạng Mục · Cấp 1–10):** Nâng cấp Sân đấu/Gaming Arena, Trung tâm Huấn luyện/Phòng Scrim, Học viện Trẻ, Trung tâm Y tế (giảm chấn thương quá tải) và Khu Thương mại/Studio Stream để sinh lời hàng tuần.
- **Thị Trường Chuyển Nhượng & Học Viện:** Ký cầu thủ tự do ($0), do thám từ đội khác, bán cầu thủ, luyện tập 3 buổi/tuần và tuyển mộ thần đồng **Wonderkid** tiềm năng 95+.
- **Chế Độ Sandbox Pro Unlimited:** Không giới hạn mùa giải, bơm ngân sách, hồi phục 100% thể lực, xuất/nhập file Save JSON.

---

## 📥 Tải Về & Cài Đặt (Windows & Android)

Truy cập mục **[GitHub Releases](https://github.com/kentophoang/kentop-sports/releases)** để tải bản build mới nhất (được biên dịch tự động bằng **Rust / Tauri v2** qua GitHub Actions):

- **Windows:** Tải `Kentop Sports_x64-setup.exe` (hoặc `.msi` / bản chạy ngay `kentop-sports.exe`).
- **Android:** Tải `app-universal-debug.apk` (hoặc `app-arm64-v8a-debug.apk`) và cài đặt trực tiếp trên điện thoại Android (Android 7.0+ / API 24+).

### Chạy Trực Tiếp Trên Trình Duyệt (Zero-Dependency)
Không cần cài đặt thêm công cụ: mở tệp [`index.html`](index.html) bằng Chrome, Edge, Cốc Cốc hoặc Firefox.

---

## 🛠️ Tự Build Ứng Dụng Bằng Rust (Dành Cho Lập Trình Viên)

Yêu cầu: **Node.js 20+**, **Rust (rustup/cargo)** và **Tauri CLI v2** (cùng Visual Studio C++ Build Tools trên Windows hoặc Android SDK/NDK cho Android).

```bash
# 1. Cài đặt Tauri CLI
npm install

# 2. Chạy thử trên Windows (Dev Mode)
npx tauri dev

# 3. Build file cài đặt Windows (.exe / .msi)
npx tauri build

# 4. Khởi tạo & Build file APK cho Android
npx tauri android init
npx tauri android build --apk --debug
```
