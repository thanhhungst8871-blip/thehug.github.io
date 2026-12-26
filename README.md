# 🎮 THE HUG — Web bán acc game trên GitHub Pages

Website bán acc game tĩnh (HTML/CSS/JavaScript thuần, không cần build), tự động deploy lên GitHub Pages mỗi khi push vào nhánh `main`.

## 🌐 Địa chỉ website

Repo này tên là `thehug.github.io` nhưng thuộc tài khoản `thanhhungst8871-blip`, nên GitHub Pages hiển thị tại:

**https://thanhhungst8871-blip.github.io/thehug.github.io/**

> ⚠️ Muốn có đúng địa chỉ `thehug.github.io` (không có tên tài khoản phía trước) thì tên tài khoản GitHub phải là `thehug`. Với tài khoản hiện tại, địa chỉ trên là đúng — mọi người truy cập/thay link bằng địa chỉ đó nhé.

## ✨ Tính năng

- Danh sách acc: Liên Quân, Free Fire, PUBG Mobile, Roblox, Valorant, Genshin Impact + 12 acc mẫu
- Tìm kiếm, lọc theo game, lọc theo khoảng giá, sắp xếp giá/giảm giá, ẩn acc đã bán
- Trang chi tiết acc (tướng/skin/rank…, bảo hành), yêu thích ❤️
- Giỏ hàng + mã giảm giá (`HUG10` giảm 10%, `THEHUG20` giảm 20% — sửa trong `js/config.js`)
- Đặt hàng: nhập tên/SĐT → chọn chuyển khoản / MoMo / ZaloPay → hiện thông tin nhận tiền + mã đơn để khách copy
- Trang quản trị (nút **"Quản trị shop"** ở chân trang, PIN mặc định `123456`): thêm/xoá acc, đánh dấu đã bán, khôi phục mẫu

## ⚙️ Việc cần làm ngay khi nhận web (5 phút)

Mở file **`js/config.js`** và thay các thông tin mẫu bằng thật của bạn:

1. `zalo`, `facebook`, `telegram`, `phone` — kênh liên hệ
2. `bank.accountNumber`, `bank.accountName`, `bank.name` — tài khoản ngân hàng nhận tiền
3. `momo`, `zalopay` — số ví nhận tiền
4. `adminPin` — đổi mã PIN quản trị (đừng để mặc định `123456`!)

## ➕ Thêm / sửa acc

- **Cách nhanh (không cần code):** Mở web → bấm "🔐 Quản trị shop" → nhập PIN → thêm acc mới. Acc lưu trong trình duyệt (localStorage) của thiết bị đó.
- **Cách bền vững (hiển thị với mọi khách):** Sửa file `js/products.js`, thêm/bớt các acc trong mảng `SAMPLE_PRODUCTS`, rồi commit & push lên `main`. Sau khi thêm bằng cách này, ở trang quản trị bấm **"Khôi phục danh sách acc mẫu"** để web nạp lại danh sách từ file.

## 🚀 Cách web lên sóng

Đã cấu hình sẵn GitHub Actions (`.github/workflows/static.yml`): cứ push code lên nhánh `main` là web tự cập nhật trong ~1 phút. Kiểm tra tiến độ ở tab **Actions** của repo. Trong Settings → Pages: Source = **GitHub Actions**.

## ⚠️ Lưu ý quan trọng về thanh toán

GitHub Pages chỉ chứa website tĩnh, **không có máy chủ xử lý thanh toán tự động**. Luồng hiện tại: khách đặt hàng trên web → chuyển khoản theo thông tin trong `js/config.js` (đúng mã đơn) → gửi biên lai qua Zalo → shop giao acc thủ công. Đây là cách các shop nhỏ trên GitHub Pages thường dùng. Muốn tự động hoàn toàn sau này cần thêm backend (Formspree/Firebase…).

## 📁 Cấu trúc

```
index.html          Trang chính
css/style.css       Giao diện
js/config.js        ⚙️ Thông tin shop, ngân hàng, PIN, mã giảm giá
js/products.js      Danh sách acc mẫu
js/app.js           Logic: tìm kiếm, giỏ hàng, đặt hàng, quản trị
assets/hero.jpg     Ảnh bìa
.github/workflows/  Tự động deploy lên GitHub Pages
```
