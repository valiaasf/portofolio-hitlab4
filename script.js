// ===== 1. DARK MODE TOGGLE =====
// Tema gelap = class "dark" pada <body>, diaktifkan/dimatikan lewat JavaScript.
const tombolTema = document.querySelector("#theme-toggle");
const ikonTema = document.querySelector("#theme-toggle-icon");

// Perbarui ikon & label tombol sesuai tema aktif (☀️ = Light, 🌙 = Dark)
const perbaruiTombol = () => {
  const gelap = document.body.classList.contains("dark");
  ikonTema.textContent = gelap ? "🌙" : "☀️";
  tombolTema.setAttribute(
    "aria-label",
    gelap ? "Ganti ke tema terang" : "Ganti ke tema gelap"
  );
};

// Pulihkan tema tersimpan (default: light = tampilan awal)
try {
  if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
  }
} catch (e) {
  // localStorage tidak tersedia; pakai default
}
perbaruiTombol();

tombolTema.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  perbaruiTombol();
  try {
    localStorage.setItem(
      "theme",
      document.body.classList.contains("dark") ? "dark" : "light"
    );
  } catch (e) {
    // abaikan jika penyimpanan diblokir
  }
});

// ===== 2. FORM HANDLING =====
const form = document.querySelector("#form-kontak");
const konfirmasi = document.querySelector("#konfirmasi");

// form hanya ada di index.html (script ini juga dipakai users.html)
if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault(); // cegah halaman reload

    const nama = document.querySelector("#name").value.trim();

    // textContent (bukan innerHTML) agar input pengguna aman
    konfirmasi.textContent = "Halo " + nama + ", pesan Anda berhasil terkirim!";
    konfirmasi.classList.add("show");

    form.reset();
  });
}

// ===== 3. SMOOTH SCROLL =====
// CSS (html { scroll-behavior: smooth }) sudah ada; ini tambahan lewat JavaScript.
const linkMenu = document.querySelectorAll('a[href^="#"]');

linkMenu.forEach((link) => {
  link.addEventListener("click", (event) => {
    const target = document.querySelector(link.getAttribute("href"));
    if (!target) return;

    event.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
    history.pushState(null, "", link.getAttribute("href"));
  });
});