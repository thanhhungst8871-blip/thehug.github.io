/* ============================================================
   THE HUG - CẤU HÌNH SHOP
   👉 Sửa thông tin của bạn trong file này (không cần sửa code khác)
   Các số dưới đây đang là MẪU - hãy thay bằng số thật của bạn.
   ============================================================ */
window.SHOP_CONFIG = {
  shopName: "THE HUG",
  tagline: "Shop Acc Game Uy Tín",

  /* Liên hệ của shop */
  phone: "0900 000 000",
  zalo: "https://zalo.me/0900000000",
  facebook: "https://facebook.com/",
  telegram: "https://t.me/",

  /* Thông tin nhận tiền (hiển thị sau khi khách đặt hàng) */
  bank: {
    name: "MB Bank",
    accountNumber: "0000 0000 0000",      // <- SỐ TÀI KHOẢN THẬT
    accountName: "NGUYEN VAN A",          // <- TÊN CHỦ TÀI KHOẢN
    noteHint: "Nội dung chuyển khoản = Mã đơn hàng"
  },
  momo: "0900 000 000",                    // <- SỐ MOMO THẬT
  zalopay: "0900 000 000",                 // <- SỐ ZALOPAY THẬT

  /* Mã giảm giá: mã -> phần trăm giảm */
  promoCodes: {
    "HUG10": 10,
    "THEHUG20": 20
  },

  /* Mã PIN trang quản trị (bấm "Quản trị shop" ở chân trang).
     ⚠️ Nhớ đổi mã này sau khi web lên sóng! */
  adminPin: "123456"
};
