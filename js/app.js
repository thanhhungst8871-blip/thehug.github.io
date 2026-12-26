/* THE HUG — Logic shop (lọc/tìm kiếm, giỏ hàng, đặt hàng, quản trị) */
(function () {
  "use strict";
  var CFG = window.SHOP_CONFIG || {};
  var LS_PRODUCTS = "thehug_products_v1";
  var LS_CART = "thehug_cart_v1";
  var LS_FAVS = "thehug_favs_v1";
  var LS_ORDERS = "thehug_orders_v1";

  /* ---------- helpers ---------- */
  function $(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function fmt(n) { return Number(n || 0).toLocaleString("vi-VN") + "₫"; }
  function load(key, fallback) {
    try { var v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; }
    catch (e) { return fallback; }
  }
  function save(key, val) { try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {} }
  function toast(msg) {
    var t = $("toast"); t.textContent = msg; t.classList.add("show");
    clearTimeout(t._h); t._h = setTimeout(function () { t.classList.remove("show"); }, 2600);
  }
  function coverBg(hue) {
    hue = isNaN(hue) ? 265 : hue;
    return "background:linear-gradient(135deg,hsl(" + hue + ",85%,42%),hsl(" + ((hue + 55) % 360) + ",85%,26%))";
  }
  function discountPct(p) {
    if (!p.originalPrice || p.originalPrice <= p.price) return 0;
    return Math.round((1 - p.price / p.originalPrice) * 100);
  }
  function statusInfo(p) {
    if (p.status === "sold") return { cls: "sold", text: "ĐÃ BÁN" };
    if (p.status === "hot") return { cls: "hot", text: "🔥 HOT" };
    return { cls: "con", text: "CÒN HÀNG" };
  }

  /* ---------- state ---------- */
  var products = load(LS_PRODUCTS, null);
  if (!Array.isArray(products) || !products.length) {
    products = JSON.parse(JSON.stringify(window.SAMPLE_PRODUCTS || []));
  }
  var cart = load(LS_CART, []);          // mảng id acc (mỗi acc chỉ mua 1 lần)
  var favs = load(LS_FAVS, []);
  var activeGame = "all";
  var onlyFav = false;
  var appliedPromo = null;               // {code, pct}

  function persistProducts() { save(LS_PRODUCTS, products); }
  function byId(id) { return products.find(function (p) { return p.id === id; }); }

  /* ---------- config into page ---------- */
  function applyConfig() {
    if (CFG.zalo) { $("heroZalo").href = CFG.zalo; $("ctZalo").href = CFG.zalo; }
    if (CFG.facebook) $("ctFacebook").href = CFG.facebook;
    if (CFG.telegram) $("ctTelegram").href = CFG.telegram;
    if (CFG.phone) {
      $("ctPhone").href = "tel:" + CFG.phone.replace(/\s/g, "");
      $("phoneText").textContent = CFG.phone;
    }
    var games = [];
    products.forEach(function (p) { if (games.indexOf(p.game) < 0) games.push(p.game); });
    $("footGames").innerHTML = games.map(function (g) {
      return '<a href="#shop" data-game-link="' + esc(g) + '">' + esc(g) + "</a>";
    }).join("<br>");
    document.querySelectorAll("[data-game-link]").forEach(function (a) {
      a.addEventListener("click", function () { setGame(a.getAttribute("data-game-link")); });
    });
  }

  /* ---------- render: game pills ---------- */
  function renderPills() {
    var games = ["all"];
    products.forEach(function (p) { if (games.indexOf(p.game) < 0) games.push(p.game); });
    $("gamePills").innerHTML = games.map(function (g) {
      var count = g === "all" ? products.length
        : products.filter(function (p) { return p.game === g; }).length;
      var label = g === "all" ? "🎮 Tất cả" : g;
      return '<button class="pill' + (activeGame === g ? " active" : "") + '" data-game="' + esc(g) + '">' +
        esc(label) + " (" + count + ")</button>";
    }).join("");
    document.querySelectorAll("#gamePills .pill").forEach(function (b) {
      b.addEventListener("click", function () { setGame(b.getAttribute("data-game")); });
    });
  }
  function setGame(g) { activeGame = g; renderPills(); renderGrid(); }

  /* ---------- render: products ---------- */
  function getFiltered() {
    var q = $("searchInput").value.trim().toLowerCase();
    var priceRange = $("priceFilter").value;
    var hideSold = $("hideSold").checked;
    var list = products.filter(function (p) {
      if (activeGame !== "all" && p.game !== activeGame) return false;
      if (onlyFav && favs.indexOf(p.id) < 0) return false;
      if (hideSold && p.status === "sold") return false;
      if (priceRange !== "all") {
        var parts = priceRange.split("-");
        if (p.price < +parts[0] || p.price > +parts[1]) return false;
      }
      if (q) {
        var hay = (p.title + " " + p.game + " " + p.code + " " + (p.desc || "") + " " +
          Object.keys(p.stats || {}).join(" ") + " " + Object.values(p.stats || {}).join(" ")).toLowerCase();
        if (hay.indexOf(q) < 0) return false;
      }
      return true;
    });
    var sort = $("sortSelect").value;
    list.sort(function (a, b) {
      if (sort === "price-asc") return a.price - b.price;
      if (sort === "price-desc") return b.price - a.price;
      if (sort === "discount") return discountPct(b) - discountPct(a);
      var ah = a.status === "hot" ? 0 : a.status === "con" ? 1 : 2;
      var bh = b.status === "hot" ? 0 : b.status === "con" ? 1 : 2;
      return ah - bh;
    });
    return list;
  }

  function renderGrid() {
    var list = getFiltered();
    var grid = $("productGrid");
    $("emptyState").hidden = list.length > 0;
    $("resultCount").textContent = "Hiển thị " + list.length + " acc" + (onlyFav ? " yêu thích ❤️" : "");
    $("statTotal").textContent = products.filter(function (p) { return p.status !== "sold"; }).length;

    grid.innerHTML = list.map(function (p) {
      var st = statusInfo(p);
      var sold = p.status === "sold";
      var disc = discountPct(p);
      var statChips = Object.keys(p.stats || {}).slice(0, 3).map(function (k) {
        return '<span class="chip">' + esc(k) + ": " + esc(p.stats[k]) + "</span>";
      }).join("");
      return '<article class="card">' +
        '<div class="cover" style="' + coverBg(p.hue) + '">' +
          '<span style="font-size:4rem">' + esc(p.icon || "🎮") + "</span>" +
          '<span class="game-tag">' + esc(p.game) + "</span>" +
          (disc && !sold ? '<span class="discount">-' + disc + "%</span>" : "") +
          '<span class="status ' + st.cls + '">' + st.text + "</span>" +
          '<button class="fav-btn' + (favs.indexOf(p.id) >= 0 ? " on" : "") + '" data-fav="' + p.id + '" title="Yêu thích">❤️</button>' +
        "</div>" +
        '<div class="card-body">' +
          '<h3 data-detail="' + p.id + '">' + esc(p.title) + "</h3>" +
          '<p class="meta">Mã: <b>' + esc(p.code) + "</b> · " + esc(p.rank || "") + "</p>" +
          '<div class="chips">' + statChips + "</div>" +
          '<div class="price-row"><span class="price">' + fmt(p.price) + "</span>" +
            (disc ? '<span class="old-price">' + fmt(p.originalPrice) + "</span>" : "") + "</div>" +
          '<div class="card-actions">' +
            '<button class="btn btn-detail" data-detail="' + p.id + '">Chi tiết</button>' +
            (sold
              ? '<button class="btn btn-hero" disabled>Đã bán</button>'
              : '<button class="btn btn-hero" data-add="' + p.id + '">🛒 Thêm vào giỏ</button>') +
          "</div>" +
        "</div></article>";
    }).join("");

    grid.querySelectorAll("[data-detail]").forEach(function (el) {
      el.addEventListener("click", function () { openDetail(el.getAttribute("data-detail")); });
    });
    grid.querySelectorAll("[data-add]").forEach(function (el) {
      el.addEventListener("click", function () { addToCart(el.getAttribute("data-add")); });
    });
    grid.querySelectorAll("[data-fav]").forEach(function (el) {
      el.addEventListener("click", function (e) { e.stopPropagation(); toggleFav(el.getAttribute("data-fav")); });
    });
  }

  /* ---------- favorites ---------- */
  function toggleFav(id) {
    var i = favs.indexOf(id);
    if (i >= 0) { favs.splice(i, 1); toast("Đã bỏ khỏi yêu thích"); }
    else { favs.push(id); toast("❤️ Đã thêm vào yêu thích"); }
    save(LS_FAVS, favs);
    $("favCount").textContent = favs.length;
    renderGrid();
  }

  /* ---------- detail modal ---------- */
  function openDetail(id) {
    var p = byId(id); if (!p) return;
    var st = statusInfo(p);
    var sold = p.status === "sold";
    var specs = Object.keys(p.stats || {}).map(function (k) {
      return '<div class="spec"><span>' + esc(k) + "</span><b>" + esc(p.stats[k]) + "</b></div>";
    }).join("");
    $("detailContent").innerHTML =
      '<div class="detail-cover" style="' + coverBg(p.hue) + '">' + esc(p.icon || "🎮") +
        '<span class="code">Mã acc: ' + esc(p.code) + "</span></div>" +
      "<h2 style='font-size:1.3rem'>" + esc(p.title) + "</h2>" +
      '<p class="meta" style="margin-top:6px">' + esc(p.game) + " · " + esc(p.rank || "") + " · " + esc(p.level || "") +
        ' · <span class="status ' + st.cls + '" style="position:static;padding:2px 10px">' + st.text + "</span></p>" +
      '<div class="spec-grid">' + specs +
        '<div class="spec"><span>Đăng nhập</span><b>' + esc(p.login || "Liên hệ shop") + "</b></div>" +
        '<div class="spec"><span>Bảo hành</span><b>Đổi trả 24h nếu sai thông tin</b></div>' +
      "</div>" +
      "<p style='color:var(--muted)'>" + esc(p.desc || "") + "</p>" +
      '<div class="price-row" style="margin:16px 0"><span class="price" style="font-size:1.7rem">' + fmt(p.price) + "</span>" +
        (discountPct(p) ? '<span class="old-price">' + fmt(p.originalPrice) + "</span>" : "") + "</div>" +
      (sold
        ? '<button class="btn btn-hero btn-block" disabled>Acc này đã bán — liên hệ shop tìm acc tương tự</button>'
        : '<div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn btn-hero" style="flex:1" id="dBuyNow">Mua ngay</button>' +
          '<button class="btn btn-ghost" style="flex:1" id="dAddCart">🛒 Thêm vào giỏ</button></div>');
    openModal("detailModal");
    var add = $("dAddCart"), buy = $("dBuyNow");
    if (add) add.addEventListener("click", function () { addToCart(p.id); closeModal("detailModal"); openCart(); });
    if (buy) buy.addEventListener("click", function () {
      addToCart(p.id, true); closeModal("detailModal"); openCheckout();
    });
  }

  /* ---------- cart ---------- */
  function cartProducts() {
    return cart.map(byId).filter(Boolean);
  }
  function cartTotals() {
    var sub = cartProducts().reduce(function (s, p) { return s + p.price; }, 0);
    var disc = appliedPromo ? Math.round(sub * appliedPromo.pct / 100) : 0;
    return { sub: sub, disc: disc, total: sub - disc };
  }
  function addToCart(id, silent) {
    var p = byId(id);
    if (!p || p.status === "sold") return;
    if (cart.indexOf(id) >= 0) { if (!silent) toast("Acc này đã có trong giỏ rồi"); return; }
    cart.push(id); save(LS_CART, cart);
    renderCart();
    if (!silent) toast("🛒 Đã thêm acc " + p.code + " vào giỏ!");
  }
  function removeFromCart(id) {
    cart = cart.filter(function (x) { return x !== id; });
    save(LS_CART, cart); renderCart();
  }
  function renderCart() {
    var items = cartProducts();
    $("cartCount").textContent = items.length;
    $("favCount").textContent = favs.length;
    if (!items.length) {
      $("cartItems").innerHTML = '<p class="cart-empty">🛒 Giỏ hàng trống.<br>Hãy chọn một acc và thêm vào giỏ nhé!</p>';
    } else {
      $("cartItems").innerHTML = items.map(function (p) {
        return '<div class="cart-item">' +
          '<div class="mini-cover" style="' + coverBg(p.hue) + '">' + esc(p.icon || "🎮") + "</div>" +
          '<div style="flex:1"><h4>' + esc(p.code) + " — " + esc(p.game) + '</h4>' +
          '<div style="color:var(--green);font-weight:900">' + fmt(p.price) + "</div></div>" +
          '<button class="rm" data-remove="' + p.id + '">Xoá</button></div>';
      }).join("");
      document.querySelectorAll("[data-remove]").forEach(function (b) {
        b.addEventListener("click", function () { removeFromCart(b.getAttribute("data-remove")); });
      });
    }
    var t = cartTotals();
    $("subTotal").textContent = fmt(t.sub);
    $("discountRow").hidden = !t.disc;
    $("discountVal").textContent = "-" + fmt(t.disc);
    $("grandTotal").textContent = fmt(t.total);
    $("checkoutBtn").toggleAttribute("disabled", !items.length);
  }
  function openCart() {
    $("cartDrawer").classList.add("open");
    $("overlay").classList.add("show");
    $("cartDrawer").setAttribute("aria-hidden", "false");
  }
  function closeCart() {
    $("cartDrawer").classList.remove("open");
    $("overlay").classList.remove("show");
    $("cartDrawer").setAttribute("aria-hidden", "true");
  }

  /* ---------- modals ---------- */
  function openModal(id) { $(id).hidden = false; document.body.style.overflow = "hidden"; }
  function closeModal(id) { $(id).hidden = true; document.body.style.overflow = ""; }
  document.querySelectorAll(".modal").forEach(function (m) {
    m.querySelectorAll("[data-close]").forEach(function (el) {
      el.addEventListener("click", function () { closeModal(m.id); });
    });
  });
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    ["detailModal", "checkoutModal", "adminModal"].forEach(closeModal);
    closeCart();
  });

  /* ---------- checkout ---------- */
  function payBox(order) {
    var note = order.code;
    if (order.payment === "bank") {
      var b = CFG.bank || {};
      return '<div class="pay-box">' +
        '<div class="row"><span>Ngân hàng</span><b>' + esc(b.name || "—") + "</b></div>" +
        '<div class="row"><span>Số tài khoản</span><span><b>' + esc(b.accountNumber || "—") + '</b> <button class="copy-btn" data-copy="' + esc(b.accountNumber || "") + '">Copy</button></span></div>' +
        '<div class="row"><span>Chủ tài khoản</span><b>' + esc(b.accountName || "—") + "</b></div>" +
        '<div class="row"><span>Số tiền</span><span><b style="color:var(--green)">' + fmt(order.total) + '</b></span></div>' +
        '<div class="row"><span>Nội dung chuyển khoản</span><span><b style="color:var(--gold)">' + esc(note) + '</b> <button class="copy-btn" data-copy="' + esc(note) + '">Copy</button></span></div>' +
        "</div>";
    }
    if (order.payment === "momo" || order.payment === "zalopay") {
      var num = order.payment === "momo" ? CFG.momo : CFG.zalopay;
      var label = order.payment === "momo" ? "MoMo" : "ZaloPay";
      return '<div class="pay-box">' +
        '<div class="row"><span>' + label + " người nhận</span><span><b>" + esc(num || "—") + '</b> <button class="copy-btn" data-copy="' + esc(num || "") + '">Copy</button></span></div>' +
        '<div class="row"><span>Số tiền</span><b style="color:var(--green)">' + fmt(order.total) + "</b></div>" +
        '<div class="row"><span>Ghi chú chuyển tiền</span><span><b style="color:var(--gold)">' + esc(note) + '</b> <button class="copy-btn" data-copy="' + esc(note) + '">Copy</button></span></div>' +
        "</div>";
    }
    return '<div class="pay-box"><p>Shop sẽ liên hệ qua số điện thoại <b>' + esc(order.phone) + "</b> để hướng dẫn thanh toán.</p></div>";
  }

  function bindCopy(scope) {
    (scope || document).querySelectorAll("[data-copy]").forEach(function (b) {
      b.addEventListener("click", function () {
        var txt = b.getAttribute("data-copy");
        function done() { toast("📋 Đã copy: " + txt); }
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(txt).then(done, done);
        } else { done(); }
      });
    });
  }

  function openCheckout() {
    var items = cartProducts();
    if (!items.length) { toast("Giỏ hàng đang trống"); return; }
    closeCart();
    var t = cartTotals();
    $("checkoutContent").innerHTML =
      "<h2 style='margin-bottom:4px'>📋 Đặt hàng</h2>" +
      "<p class='meta' style='margin-bottom:16px'>" + items.map(function (p) { return esc(p.code); }).join(" · ") +
        " — Tổng: <b style='color:var(--green)'>" + fmt(t.total) + "</b>" + (t.disc ? " (đã giảm " + fmt(t.disc) + ")" : "") + "</p>" +
      '<form id="checkoutForm">' +
        '<div class="field"><label>Họ tên của bạn *</label><input id="coName" required placeholder="VD: Nguyễn Văn A"></div>' +
        '<div class="field"><label>Số điện thoại (Zalo) *</label><input id="coPhone" required inputmode="tel" placeholder="VD: 0901234567"></div>' +
        '<div class="field"><label>Hình thức thanh toán</label><div class="pay-options">' +
          '<label class="pay-option"><input type="radio" name="pay" value="bank" checked> 🏦 Chuyển khoản ngân hàng</label>' +
          '<label class="pay-option"><input type="radio" name="pay" value="momo"> 🟣 Ví MoMo</label>' +
          '<label class="pay-option"><input type="radio" name="pay" value="zalopay"> 🔵 ZaloPay</label>' +
          '<label class="pay-option"><input type="radio" name="pay" value="cod"> 💵 Thanh toán khi nhận acc (shop xác nhận trước)</label>' +
        "</div></div>" +
        '<div class="field"><label>Ghi chú (không bắt buộc)</label><textarea id="coNote" rows="2" placeholder="VD: Cần đổi sang email của em..."></textarea></div>' +
        '<button class="btn btn-hero btn-block" type="submit">Tạo đơn hàng →</button>' +
      "</form>";
    openModal("checkoutModal");

    $("checkoutForm").addEventListener("submit", function (e) {
      e.preventDefault();
      var name = $("coName").value.trim();
      var phone = $("coPhone").value.trim();
      var payment = document.querySelector('input[name="pay"]:checked').value;
      if (phone.replace(/\D/g, "").length < 9) { toast("⚠️ Số điện thoại chưa đúng, nhập lại nhé"); return; }
      var orderCode = "DH" + Date.now().toString().slice(-8);
      var order = {
        code: orderCode, name: name, phone: phone, payment: payment,
        items: items.map(function (p) { return p.code; }),
        total: t.total, note: $("coNote").value.trim(),
        createdAt: new Date().toISOString()
      };
      var orders = load(LS_ORDERS, []);
      orders.push(order); save(LS_ORDERS, orders);

      /* Đánh dấu acc đã bán ngay trong demo tĩnh này */
      items.forEach(function (p) { p.status = "sold"; });
      persistProducts();
      cart = []; save(LS_CART, cart);
      appliedPromo = null; $("promoInput").value = "";
      renderCart(); renderGrid(); renderPills();

      var payNames = { bank: "chuyển khoản ngân hàng", momo: "MoMo", zalopay: "ZaloPay", cod: "khi nhận acc" };
      $("checkoutContent").innerHTML =
        '<div class="order-success">' +
          '<div class="big-icon">🎉</div>' +
          "<h2>Đặt hàng thành công!</h2>" +
          '<p style="color:var(--muted);margin-top:6px">Cảm ơn <b>' + esc(name) + "</b> đã đặt " + items.length +
            " acc (" + esc(order.items.join(", ")) + ") bằng hình thức <b>" + payNames[payment] + "</b>.</p>" +
          '<p style="margin-top:12px">Mã đơn hàng của bạn:</p><p class="order-code">' + esc(orderCode) + "</p>" +
          payBox(order) +
          "<p style='color:var(--muted);font-size:.92rem'>Bước cuối: chuyển đúng số tiền + nội dung mã đơn, rồi gửi ảnh biên lai qua Zalo cho shop. Shop giao acc trong 5–15 phút (8h–23h).</p>" +
          '<div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:16px;justify-content:center">' +
            (CFG.zalo ? '<a class="btn btn-zalo" href="' + esc(CFG.zalo) + '" target="_blank" rel="noopener">💙 Gửi biên lai qua Zalo</a>' : "") +
            '<button class="btn btn-ghost" data-close2>Tiếp tục mua sắm</button>' +
          "</div>" +
        "</div>";
      var closeBtn = document.querySelector("[data-close2]");
      if (closeBtn) closeBtn.addEventListener("click", function () { closeModal("checkoutModal"); });
      bindCopy($("checkoutContent"));
      toast("🎉 Đặt hàng thành công! Mã đơn: " + orderCode);
    });
  }

  /* ---------- admin ---------- */
  function openAdmin() {
    $("adminContent").innerHTML =
      "<h2 style='margin-bottom:6px'>🔐 Quản trị shop</h2>" +
      "<p class='meta' style='margin-bottom:16px'>Nhập mã PIN để thêm / xoá / đánh dấu bán acc. (Mã mặc định trong js/config.js — nhớ đổi!)</p>" +
      '<form id="pinForm"><div class="field"><label>Mã PIN quản trị</label><input id="pinInput" type="password" required placeholder="••••••"></div>' +
      '<button class="btn btn-hero btn-block" type="submit">Đăng nhập</button></form>';
    openModal("adminModal");
    $("pinForm").addEventListener("submit", function (e) {
      e.preventDefault();
      if ($("pinInput").value === (CFG.adminPin || "123456")) renderAdmin();
      else toast("⚠️ Sai mã PIN");
    });
  }

  function renderAdmin() {
    var rows = products.map(function (p) {
      var st = statusInfo(p);
      return '<div class="admin-item"><div><b>' + esc(p.code) + "</b> · " + esc(p.title.slice(0, 46)) +
        '<br><span style="color:var(--muted)">' + fmt(p.price) + ' · <span class="status ' + st.cls + '" style="position:static;padding:1px 9px;font-size:.72rem">' + st.text + "</span></span></div>" +
        '<div class="acts">' +
          (p.status === "sold"
            ? '<button class="mini-btn" data-unsold="' + p.id + '">Đặt lại còn</button>'
            : '<button class="mini-btn" data-mark-sold="' + p.id + '">Đánh dấu đã bán</button>') +
          '<button class="mini-btn danger" data-del="' + p.id + '">Xoá</button>' +
        "</div></div>";
    }).join("");

    $("adminContent").innerHTML =
      "<h2 style='margin-bottom:4px'>🛠️ Quản trị THE HUG</h2>" +
      "<p class='meta' style='margin-bottom:16px'>Tổng: " + products.length + " acc · Dữ liệu lưu tại trình duyệt này (localStorage). Để bán acc thật cho nhiều khách, xem hướng dẫn trong README.md.</p>" +
      '<form id="addForm">' +
        "<h3 style='margin-bottom:10px'>➕ Thêm acc mới</h3>" +
        '<div class="field"><label>Tên acc / tiêu đề *</label><input id="adTitle" required placeholder="VD: Liên Quân — Rank Cao Thủ, skin Tuyệt Sắc"></div>' +
        '<div class="two-col">' +
          '<div class="field"><label>Game *</label><select id="adGame">' +
            ["Liên Quân Mobile", "Free Fire", "PUBG Mobile", "Roblox", "Valorant", "Genshin Impact", "Game khác"].map(function (g) {
              return '<option value="' + esc(g) + '">' + esc(g) + "</option>";
            }).join("") + "</select></div>" +
          '<div class="field"><label>Mã acc</label><input id="adCode" placeholder="Tự sinh nếu trống"></div>' +
        "</div>" +
        '<div class="two-col">' +
          '<div class="field"><label>Giá bán (VNĐ) *</label><input id="adPrice" type="number" min="1000" step="1000" required placeholder="299000"></div>' +
          '<div class="field"><label>Giá gốc (để hiện % giảm)</label><input id="adOrig" type="number" min="0" step="1000" placeholder="550000"></div>' +
        "</div>" +
        '<div class="two-col">' +
          '<div class="field"><label>Hạng / Rank</label><input id="adRank" placeholder="VD: Cao Thủ 20 sao"></div>' +
          '<div class="field"><label>Icon (emoji)</label><input id="adIcon" maxlength="2" placeholder="⚔️"></div>' +
        "</div>" +
        '<div class="field"><label>Mô tả</label><textarea id="adDesc" rows="2" placeholder="Mô tả nhanh về acc..."></textarea></div>' +
        '<button class="btn btn-hero btn-block" type="submit">Thêm acc lên shop</button>' +
      "</form>" +
      '<div class="admin-list">' + rows + "</div>" +
      '<button class="btn btn-ghost btn-block" id="resetBtn" style="margin-top:16px">♻️ Khôi phục danh sách acc mẫu</button>';

    $("addForm").addEventListener("submit", function (e) {
      e.preventDefault();
      var code = $("adCode").value.trim().toUpperCase();
      if (!code) code = "ACC-" + Date.now().toString().slice(-5);
      products.unshift({
        id: "acc" + Date.now(), code: code,
        title: $("adTitle").value.trim(), game: $("adGame").value,
        price: +$("adPrice").value, originalPrice: +$("adOrig").value || 0,
        rank: $("adRank").value.trim(), level: "",
        stats: {}, login: "Liên hệ shop để nhận thông tin đăng nhập",
        desc: $("adDesc").value.trim(),
        status: "con", icon: $("adIcon").value.trim() || "🎮", hue: Math.floor(Math.random() * 360)
      });
      persistProducts(); applyConfig(); renderPills(); renderGrid(); renderAdmin();
      toast("✅ Đã thêm acc " + code + " lên shop!");
    });

    $("adminContent").querySelectorAll("[data-mark-sold]").forEach(function (b) {
      b.addEventListener("click", function () {
        byId(b.getAttribute("data-mark-sold")).status = "sold";
        persistProducts(); renderAdmin(); renderGrid(); renderPills(); toast("Đã đánh dấu đã bán");
      });
    });
    $("adminContent").querySelectorAll("[data-unsold]").forEach(function (b) {
      b.addEventListener("click", function () {
        byId(b.getAttribute("data-unsold")).status = "con";
        persistProducts(); renderAdmin(); renderGrid(); renderPills(); toast("Đã đặt lại trạng thái còn hàng");
      });
    });
    $("adminContent").querySelectorAll("[data-del]").forEach(function (b) {
      b.addEventListener("click", function () {
        if (!confirm("Xoá acc này khỏi shop?")) return;
        var id = b.getAttribute("data-del");
        products = products.filter(function (p) { return p.id !== id; });
        cart = cart.filter(function (x) { return x !== id; }); save(LS_CART, cart);
        persistProducts(); renderAdmin(); renderGrid(); renderPills(); renderCart(); toast("Đã xoá acc");
      });
    });
    $("resetBtn").addEventListener("click", function () {
      if (!confirm("Khôi phục về danh sách acc mẫu? Các acc bạn tự thêm sẽ bị xoá.")) return;
      localStorage.removeItem(LS_PRODUCTS);
      products = JSON.parse(JSON.stringify(window.SAMPLE_PRODUCTS || []));
      applyConfig(); renderAdmin(); renderGrid(); renderPills(); renderCart();
      toast("♻️ Đã khôi phục danh sách mẫu");
    });
  }

  /* ---------- events ---------- */
  ["searchInput", "priceFilter", "sortSelect", "hideSold"].forEach(function (id) {
    $(id).addEventListener("input", renderGrid);
    $(id).addEventListener("change", renderGrid);
  });
  $("cartBtn").addEventListener("click", openCart);
  $("cartClose").addEventListener("click", closeCart);
  $("overlay").addEventListener("click", closeCart);
  $("checkoutBtn").addEventListener("click", openCheckout);
  $("adminOpenBtn").addEventListener("click", openAdmin);
  $("favBtn").addEventListener("click", function () {
    onlyFav = !onlyFav; renderGrid();
    toast(onlyFav ? "❤️ Đang hiện acc yêu thích" : "Đang hiện tất cả acc");
    if (onlyFav) document.getElementById("shop").scrollIntoView({ behavior: "smooth" });
  });
  $("promoBtn").addEventListener("click", function () {
    var code = $("promoInput").value.trim().toUpperCase();
    var pct = (CFG.promoCodes || {})[code];
    if (pct) { appliedPromo = { code: code, pct: pct }; renderCart(); toast("🎁 Áp mã " + code + ": giảm " + pct + "%!"); }
    else { appliedPromo = null; renderCart(); toast("⚠️ Mã giảm giá không đúng"); }
  });

  /* ---------- init ---------- */
  applyConfig();
  renderPills();
  renderGrid();
  renderCart();
})();
