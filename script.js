// == d/l mode ==
const root = document.documentElement;
const themeToggle = document.getElementById("theme-toggle");
const themeIcon = document.getElementById("theme-toggle-icon");

// Terapkan tema ("dark" atau "light") ke halaman dan perbarui tombol.
// Ikon menunjukkan tema yang sedang aktif (☀️ = Light, 🌙 = Dark).
const applyTheme = (theme) => {
  root.setAttribute("data-theme", theme);
  const isDark = theme === "dark";
  themeIcon.textContent = isDark ? "🌙" : "☀️";
  themeToggle.setAttribute(
    "aria-label",
    isDark ? "Ganti ke tema terang" : "Ganti ke tema gelap"
  );
};

// Ambil tema tersimpan (default: light = tampilan awal)
let savedTheme = "light";
try {
  savedTheme = localStorage.getItem("theme") || "light";
} catch (e) {
  // localStorage tidak tersedia; pakai default
}
applyTheme(savedTheme);

themeToggle.addEventListener("click", () => {
  const nextTheme = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  applyTheme(nextTheme);
  try {
    localStorage.setItem("theme", nextTheme);
  } catch (e) {
    // abaikan jika penyimpanan diblokir
  }
});

// == form handl ==
const contactForm = document.querySelector(".contact-form");
const formMessage = document.getElementById("form-message");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault(); // cegah halaman reload

  const nama = document.getElementById("name").value.trim();

  // textContent (bukan innerHTML) biar yg input aman 
  formMessage.textContent = `Halo ${nama}, pesan Anda berhasil terkirim!`;
  formMessage.classList.add("show");

  contactForm.reset();
});

// ==biar smut==
const navLinks = document.querySelectorAll('a[href^="#"]');

navLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    const target = document.querySelector(link.getAttribute("href"));
    if (!target) return;

    event.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
    history.pushState(null, "", link.getAttribute("href"));
  });
});