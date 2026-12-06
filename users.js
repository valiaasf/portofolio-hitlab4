// ===== WEB API: ambil data pengguna lalu tampilkan sebagai kartu =====
const daftar = document.querySelector("#daftar");
const statusApi = document.querySelector("#status-api");
const API_URL = "https://jsonplaceholder.typicode.com/users";

// Buat satu baris info (label kecil + isi) di dalam kartu
function buatBaris(label, isi, kelas) {
  const baris = document.createElement("p");
  baris.className = "user-row " + kelas;

  const labelEl = document.createElement("span");
  labelEl.className = "user-label";
  labelEl.textContent = label;

  const isiEl = document.createElement("span");
  isiEl.className = "user-value";
  isiEl.textContent = isi;

  baris.appendChild(labelEl);
  baris.appendChild(isiEl);
  return baris;
}

// Buat satu kartu untuk satu user
function buatKartu(user) {
  const kartu = document.createElement("article");
  kartu.className = "user-card";

  const nama = document.createElement("h3");
  nama.className = "user-name";
  nama.textContent = user.name;

  kartu.appendChild(nama);
  kartu.appendChild(buatBaris("Email", user.email, "user-email"));
  kartu.appendChild(buatBaris("Company", user.company.name, "user-company"));
  return kartu;
}

async function muatUser() {
  statusApi.className = "api-status show";
  statusApi.textContent = "Loading data...";

  try {
    const response = await fetch(API_URL);

    // periksa status respons (404, 500, dst. tidak otomatis masuk catch)
    if (!response.ok) {
      throw new Error("Status: " + response.status);
    }

    const data = await response.json();

    // tampilkan 6 data pertama saja
    data.slice(0, 6).forEach((user) => {
      daftar.appendChild(buatKartu(user));
    });

    statusApi.className = "api-status";
    statusApi.textContent = "";
  } catch (error) {
    console.error(error);
    daftar.textContent = "";
    statusApi.className = "api-status show error";
    statusApi.textContent = "Maaf, data gagal dimuat";
  }
}

muatUser();