// ===== Tahun footer otomatis =====
document.getElementById("year").textContent = new Date().getFullYear();

// ===== Toggle menu mobile =====
const navToggle = document.getElementById("navToggle");
const mainNav = document.getElementById("mainNav");
navToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", isOpen);
});
mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

// ===== Filter produk =====
const filterBar = document.getElementById("filterBar");
const productCards = document.querySelectorAll(".product-card");
const emptyState = document.getElementById("emptyState");

filterBar.addEventListener("click", (e) => {
  const btn = e.target.closest(".filter-btn");
  if (!btn) return;

  filterBar
    .querySelectorAll(".filter-btn")
    .forEach((b) => b.classList.remove("is-active"));
  btn.classList.add("is-active");

  const filter = btn.dataset.filter;
  let visibleCount = 0;

  productCards.forEach((card) => {
    const match = filter === "semua" || card.dataset.category === filter;
    card.style.display = match ? "" : "none";
    if (match) visibleCount++;
  });

  emptyState.hidden = visibleCount !== 0;
});

// ===== Keranjang belanja (localStorage-free, in-memory) =====
let cart = [];

const cartCountEl = document.getElementById("cartCount");
const cartListEl = document.getElementById("cartList");
const cartTotalEl = document.getElementById("cartTotal");
const cartEmptyMsg = document.getElementById("cartEmptyMsg");
const cartPanel = document.getElementById("cartPanel");
const cartToggle = document.getElementById("cartToggle");

function formatRupiah(num) {
  return "Rp " + num.toLocaleString("id-ID");
}

function renderCart() {
  cartListEl.innerHTML = "";

  if (cart.length === 0) {
    cartEmptyMsg.hidden = false;
  } else {
    cartEmptyMsg.hidden = true;
    cart.forEach((item, index) => {
      const li = document.createElement("li");
      li.innerHTML = `
        <span>${item.name} <br><small>${formatRupiah(item.price)}</small></span>
        <button data-index="${index}" aria-label="Hapus ${item.name}">Hapus</button>
      `;
      cartListEl.appendChild(li);
    });
  }

  const total = cart.reduce((sum, item) => sum + item.price, 0);
  cartTotalEl.textContent = formatRupiah(total);
  cartCountEl.textContent = cart.length;
}

document.querySelectorAll(".btn-add").forEach((btn) => {
  btn.addEventListener("click", () => {
    const name = btn.dataset.name;
    const price = parseInt(btn.dataset.price, 10);
    cart.push({ name, price });
    renderCart();

    btn.textContent = "Ditambahkan ✓";
    btn.disabled = true;
    setTimeout(() => {
      btn.textContent = "+ Keranjang";
      btn.disabled = false;
    }, 900);
  });
});

cartListEl.addEventListener("click", (e) => {
  const removeBtn = e.target.closest("button[data-index]");
  if (!removeBtn) return;
  const idx = parseInt(removeBtn.dataset.index, 10);
  cart.splice(idx, 1);
  renderCart();
});

cartToggle.addEventListener("click", () => {
  cartPanel.hidden = !cartPanel.hidden;
});

document.addEventListener("click", (e) => {
  const fab = document.getElementById("cartFab");
  if (!fab.contains(e.target)) {
    cartPanel.hidden = true;
  }
});

renderCart();

// ===== Validasi form pemesanan =====
const orderForm = document.getElementById("orderForm");
const formSuccess = document.getElementById("formSuccess");

function setError(fieldId, message) {
  const errEl = document.getElementById("err-" + fieldId);
  if (errEl) errEl.textContent = message;
}

function validateForm() {
  let valid = true;

  const nama = document.getElementById("nama").value.trim();
  const whatsapp = document.getElementById("whatsapp").value.trim();
  const produkPilihan = document.getElementById("produkPilihan").value;

  setError("nama", "");
  setError("whatsapp", "");
  setError("produkPilihan", "");

  if (nama.length < 3) {
    setError("nama", "Nama minimal 3 huruf.");
    valid = false;
  }

  const waRegex = /^[0-9+\-\s]{9,15}$/;
  if (!waRegex.test(whatsapp)) {
    setError("whatsapp", "Nomor WhatsApp tidak valid.");
    valid = false;
  }

  if (!produkPilihan) {
    setError("produkPilihan", "Pilih salah satu produk.");
    valid = false;
  }

  return valid;
}

orderForm.addEventListener("submit", (e) => {
  e.preventDefault();
  formSuccess.hidden = true;

  if (!validateForm()) return;

  // Simulasi pengiriman pesanan (tanpa backend)
  formSuccess.hidden = false;
  orderForm.reset();
});
