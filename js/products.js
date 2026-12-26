/* ============================================================
   DANH SÁCH ACC MẪU
   👉 Sửa/thêm/bớt acc trực tiếp tại đây, hoặc dùng Trang quản trị
      (nút "Quản trị shop" ở chân trang) để thêm acc không cần code.
   status: "con" = còn hàng | "hot" = còn hàng, nổi bật | "sold" = đã bán
   ============================================================ */
window.SAMPLE_PRODUCTS = [
  {
    id: "acc01", code: "LQ-001",
    title: "Liên Quân — Rank Cao Thủ, 128 tướng, skin Tuyệt Sắc",
    game: "Liên Quân Mobile",
    price: 499000, originalPrice: 899000,
    rank: "Cao Thủ 25 sao", level: "Cấp 30 MAX",
    stats: { "Tướng": "128/130", "Skin": "210+", "Ngọc 90": "Full", "Hạng": "Cao Thủ" },
    login: "Garena đã đổi tên + sẵn sàng đổi mật khẩu",
    desc: "Acc rank Cao Thủ, full tướng gần đủ, kho skin Tuyệt Sắc + Bậc SS nhiều. Nick trắng thông tin, giao ngay, hỗ trợ đổi mật khẩu tận tình.",
    status: "hot", icon: "⚔️", hue: 265
  },
  {
    id: "acc02", code: "FF-002",
    title: "Free Fire — Full súng Evo, 15 set đồ huyền thoại",
    game: "Free Fire",
    price: 299000, originalPrice: 550000,
    rank: "Huyền Thoại", level: "Cấp 62",
    stats: { "Súng Evo": "6 cây", "Set đồ": "120+", "Pet": "Full skill", "Hạng": "Huyền Thoại" },
    login: "Facebook trắng, đổi được cả 2 lớp",
    desc: "Acc FF full súng Evo cấp max, kho đồ xịn, kim cương sẵn 300+. Phù hợp leo rank + quay hòm. Giao acc ngay sau thanh toán.",
    status: "con", icon: "🔥", hue: 18
  },
  {
    id: "acc03", code: "PB-003",
    title: "PUBG Mobile — Conqueror, skin M416 băng giá",
    game: "PUBG Mobile",
    price: 899000, originalPrice: 1500000,
    rank: "Conqueror", level: "Cấp 71",
    stats: { "KD": "5.2", "Skin súng": "60+", "Xe": "35+", "Hạng": "Conqueror" },
    login: "Email trắng, đổi email được",
    desc: "Acc PUBG thông thạo Conqueror, KD cao, full skin M416 level max, AKM, SCAR-L. Nick sạch, không hack, bảo hành đổi trả 24h.",
    status: "con", icon: "🎯", hue: 150
  },
  {
    id: "acc04", code: "RB-004",
    title: "Roblox — Blox Fruits MAX level, full tộc + gear",
    game: "Roblox",
    price: 650000, originalPrice: 1100000,
    rank: "Max Level 2550", level: "Cấp 2550",
    stats: { "Level": "2550 MAX", "Beli": "28M", "Fruits": "Full", "Gear": "Full" },
    login: "Tài khoản trắng, tặng kèm email đổi được",
    desc: "Acc Blox Fruits level max thế giới 3, full tộc V4, Cursed Dual Katana, full fruit thần thoại. Vào chơi ngay không cần cày lại.",
    status: "hot", icon: "🧱", hue: 35
  },
  {
    id: "acc05", code: "VL-005",
    title: "Valorant — Immortal 3, full skin Vandal/Phantom",
    game: "Valorant",
    price: 749000, originalPrice: 1200000,
    rank: "Immortal 3", level: "Cấp 180",
    stats: { "Skin": "85+", "Vandal": "Full", "Agent": "Full", "Hạng": "Immortal 3" },
    login: "Riot account, tặng kèm email gốc",
    desc: "Acc Valorant rank Immortal, kho skin giá trị cao (Glitchpop, Reaver, Prime...), full agent. Nick sạch, chưa vi phạm.",
    status: "con", icon: "💥", hue: 350
  },
  {
    id: "acc06", code: "GI-006",
    title: "Genshin Impact — AR60, 35 nhân vật 5 sao C6",
    game: "Genshin Impact",
    price: 1290000, originalPrice: 2100000,
    rank: "AR60", level: "AR 60",
    stats: { "Nhân vật 5★": "35", "C6": "12 bé", "Thạch": "18.500", "Map": "100%" },
    login: "Email trắng, chưa liên kết PSN",
    desc: "Acc Genshin AR60 siêu khủng, nhiều nhân vật C6, vũ khí trấn phái đầy đủ, nguyên thạch sẵn gần 20k. Sẵn sàng chơi mọi nội dung endgame.",
    status: "con", icon: "✨", hue: 200
  },
  {
    id: "acc07", code: "LQ-007",
    title: "Liên Quân — Skin Nakroth Bậc SS, rank Kim Cương",
    game: "Liên Quân Mobile",
    price: 199000, originalPrice: 380000,
    rank: "Kim Cương", level: "Cấp 30",
    stats: { "Tướng": "95", "Skin": "110+", "Ngọc 90": "80%", "Hạng": "Kim Cương" },
    login: "Garena, đổi tên + mật khẩu được",
    desc: "Acc giá rẻ cho học sinh/sinh viên: Nakroth skin SS, rank Kim Cương leo lên Cao Thủ dễ dàng. Giá này là hời, chốt nhanh kẻo bay.",
    status: "con", icon: "🗡️", hue: 265
  },
  {
    id: "acc08", code: "FF-008",
    title: "Free Fire — Acc giá rẻ leo rank, 2 súng Evo",
    game: "Free Fire",
    price: 99000, originalPrice: 200000,
    rank: "Anh Hùng", level: "Cấp 48",
    stats: { "Súng Evo": "2 cây", "Set đồ": "45+", "Pet": "20+", "Hạng": "Anh Hùng" },
    login: "Facebook trắng",
    desc: "Acc FF giá chỉ 99k, vẫn có 2 cây súng Evo + kho đồ đẹp, rank Anh Hùng sẵn sàng leo Huyền Thoại. Phù hợp người mới chơi.",
    status: "con", icon: "🎮", hue: 18
  },
  {
    id: "acc09", code: "RB-009",
    title: "Roblox — Grow a Garden + Blox Fruits level 700",
    game: "Roblox",
    price: 179000, originalPrice: 300000,
    rank: "Level 700", level: "Thế giới 2",
    stats: { "Level": "700", "Beli": "3.5M", "Pet": "VIP", "Gear": "Khá" },
    login: "Tài khoản trắng cơ bản",
    desc: "Acc Roblox tầm trung: Blox Fruits level 700 thế giới 2, kèm pet Grow a Garden xịn. Giá mềm cho bạn mới nhập môn.",
    status: "con", icon: "🍎", hue: 35
  },
  {
    id: "acc10", code: "VL-010",
    title: "Valorant — Rank Vàng, skin Prime Vandal",
    game: "Valorant",
    price: 249000, originalPrice: 450000,
    rank: "Vàng 3", level: "Cấp 95",
    stats: { "Skin": "30+", "Vandal": "Prime", "Agent": "20", "Hạng": "Vàng 3" },
    login: "Riot account cơ bản",
    desc: "Acc Valorant giá rẻ có sẵn Prime Vandal + Glitchpop Operator, rank Vàng 3. Chơi giải trí hay leo rank đều ngon.",
    status: "con", icon: "🎯", hue: 350
  },
  {
    id: "acc11", code: "PB-011",
    title: "PUBG Mobile — Ace Master, KD 3.8, nhiều skin xe",
    game: "PUBG Mobile",
    price: 449000, originalPrice: 750000,
    rank: "Ace Master", level: "Cấp 65",
    stats: { "KD": "3.8", "Skin súng": "40+", "Xe": "20+", "Hạng": "Ace Master" },
    login: "Email trắng",
    desc: "Acc PUBG rank Ace Master, KD ổn định 3.8, kho skin súng + xe đầy đủ. Nick sạch, chơi mượt mọi máy.",
    status: "con", icon: "🪖", hue: 150
  },
  {
    id: "acc12", code: "GI-012",
    title: "Genshin Impact — AR55, team Raiden + Nahida mạnh",
    game: "Genshin Impact",
    price: 399000, originalPrice: 650000,
    rank: "AR55", level: "AR 55",
    stats: { "Nhân vật 5★": "14", "Thạch": "6.200", "Map": "85%", "Team": "Meta" },
    login: "Email trắng",
    desc: "Acc Genshin AR55 team meta Raiden/Nahida/Furina, thạch sẵn 6k+. Giá tốt để bắt đầu hành trình Teyvat.",
    status: "sold", icon: "🌟", hue: 200
  }
];
