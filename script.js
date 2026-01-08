// ================== SMOOTH SCROLL ==================
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (e) => {
    const targetId = link.getAttribute("href");
    if (!targetId || targetId === "#") return;
    const targetEl = document.querySelector(targetId);
    if (!targetEl) return;
    e.preventDefault();
    targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

// ================== NAV TOGGLE ==================
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });

  navLinks.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      navLinks.classList.remove("open");
    });
  });
}

// ================== FOOTER YEAR ==================
const yearSpan = document.getElementById("year");
if (yearSpan) yearSpan.textContent = new Date().getFullYear();

// ================== MODAL ORDER ==================
// ================== TOMBOL LIHAT PAKET ==================
function goToPaket(e) {
  e.preventDefault();
  const paketSection = document.querySelector("#paket");
  if (paketSection) {
    paketSection.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

const waButtonHero = document.getElementById("waButtonHero");
const waButtonTop = document.getElementById("waButtonTop");

if (waButtonHero) waButtonHero.addEventListener("click", goToPaket);
if (waButtonTop) waButtonTop.addEventListener("click", goToPaket);


// ================== HERO BUTTON → BUKA MODAL ==================
const heroOrderBtn = document.getElementById("openOrderFromHero");

if (heroOrderBtn) {
  heroOrderBtn.addEventListener("click", function (e) {
    e.preventDefault();
    const paketSection = document.querySelector("#paket");
    if (paketSection) {
      paketSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
}


const modal = document.getElementById("orderModal");
const closeModal = document.getElementById("closeModal");
const paketTitle = document.getElementById("paketTitle");
const orderForm = document.getElementById("orderForm");

// ================== BUTTON PAKET → KERANJANG ==================
document.querySelectorAll(".btn-wa").forEach(btn => {
  btn.addEventListener("click", e => {
    e.preventDefault();

    const paket = btn.dataset.paket;
    let harga = 0;

    if (paket === "Paket Basic") harga = 200000;
    if (paket === "Paket Pro") harga = 450000;
    if (paket === "Paket Bulanan") harga = 2500000;

    localStorage.setItem("cart", JSON.stringify({ paket, harga }));
    window.location.href = "keranjang.html";
  });
});


if (closeModal) {
  closeModal.addEventListener("click", () => {
    modal.classList.remove("active");
  });
}

// ================== SUBMIT MODAL → PAKASIR ==================
if (orderForm) {
  orderForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const nama = document.getElementById("orderNama").value.trim();
    const nomor = document.getElementById("orderNomor").value.trim();
    const platform = document.getElementById("orderPlatform").value;
    const detail = document.getElementById("orderDetail").value.trim();
    const paket = modal.getAttribute("data-paket");

    let harga = 0;
    if (paket === "Paket Basic") harga = 200000;
    if (paket === "Paket Pro") harga = 450000;
    if (paket === "Paket Bulanan") harga = 2500000;

    

    // ================== SIMPAN KE LOCALSTORAGE ==================
    const orderId = "DY-" + Date.now(); // unik
    const orderData = { nama, nomor, platform, detail, paket, harga, orderId };
    localStorage.setItem("lastOrder", JSON.stringify(orderData));

    // ================== CONFIG PAKASIR ==================
    const slug = "dydesign"; // 🔴 GANTI sesuai slug asli di Pakasir kamu

    // Pakasir punya opsi custom redirect (tombol: "Kembali ke halaman merchant")
    // Dokumentasi: https://pakasir.com/p/docs
    // Kita arahkan kembali ke thanks.html sambil membawa order_id & amount.
    const cleanUrl = window.location.href.split("#")[0].split("?")[0];
    const baseDir = cleanUrl.substring(0, cleanUrl.lastIndexOf("/") + 1);
    const redirectUrl = `${baseDir}thanks.html?order_id=${encodeURIComponent(
      orderId
    )}&amount=${encodeURIComponent(harga)}`;

    const pakasirUrl = `https://app.pakasir.com/pay/${encodeURIComponent(
      slug
    )}/${encodeURIComponent(harga)}?order_id=${encodeURIComponent(
      orderId
    )}&redirect=${encodeURIComponent(redirectUrl)}`;

    // ================== REDIRECT KE PAKASIR ==================
    window.location.href = pakasirUrl;
  });
}
