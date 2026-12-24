// URL dan Key dari Supabase (sudah disesuaikan dari proyekmu)
const SUPABASE_URL = "https://vindjtevtjwlyocpmtoy.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_Y-QsBNIFq0alKuKXtMooFg_T6jZbYju";

// Nomor WA kamu (dari screenshot)
const WA_NUMBER = "6281389392721";

const supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

async function renderProducts() {
  const container = document.getElementById("produk-list");
  container.innerHTML = "<p>Memuat produk...</p>";

  const { data, error } = await supabaseClient
    .from("produk")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error(error);
    container.innerHTML = `<p>Gagal: ${error.message}</p>`;
    return;
  }

  container.innerHTML = "";
  if (!data || data.length === 0) {
    container.innerHTML = "<p>Belum ada produk. Silakan tambah lewat Admin.</p>";
    return;
  }

  data.forEach((p, index) => {
    const pesanWA = encodeURIComponent(
      `Halo, saya mau pesan *${p.nama}* (${p.harga}). Apakah stok tersedia?`
    );
    const waLink = `https://wa.me/${WA_NUMBER}?text=${pesanWA}`;

    const card = document.createElement("article");
    card.className = "card";
    card.style.animationDelay = `${index * 0.08}s`;
    card.innerHTML = `
      <img src="${p.gambar || 'https://placehold.co/600x400?text=No+Image'}" alt="${p.nama}">
      <div class="card-body">
        <span class="kategori">${p.kategori || 'Umum'}</span>
        <h4>${p.nama}</h4>
        <p>${p.deskripsi || ''}</p>
        <div class="harga">${p.harga || ''}</div>
        <a class="btn-wa" href="${waLink}" target="_blank" rel="noopener">
          Pesan via WhatsApp
        </a>
      </div>
    `;
    container.appendChild(card);
  });
}

// Dark mode
const toggleBtn = document.getElementById("theme-toggle");
function applyTheme(isDark) {
  document.body.classList.toggle("dark", isDark);
  toggleBtn.textContent = isDark ? "☀️ Mode Terang" : "🌙 Mode Gelap";
}
applyTheme(localStorage.getItem("theme") === "dark");
toggleBtn.addEventListener("click", () => {
  const isDark = document.body.classList.toggle("dark");
  localStorage.setItem("theme", isDark ? "dark" : "light");
  toggleBtn.textContent = isDark ? "☀️ Mode Terang" : "🌙 Mode Gelap";
});

// Form kontak
const form = document.getElementById("contact-form");
const statusEl = document.getElementById("form-status");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const nama = document.getElementById("nama");
  const wa = document.getElementById("wa");
  const pesan = document.getElementById("pesan");
  statusEl.textContent = "";
  statusEl.className = "form-status";

  let valid = true;
  [nama, wa, pesan].forEach((el) => {
    if (!el.value.trim()) {
      el.classList.add("shake");
      valid = false;
      setTimeout(() => el.classList.remove("shake"), 400);
    }
  });

  if (!valid) {
    statusEl.textContent = "Mohon lengkapi semua kolom.";
    statusEl.classList.add("show", "error");
    return;
  }

    const teks = encodeURIComponent(
    `*Pesan Baru dari Website*\n\nNama: ${nama.value}\nNo. WA: ${wa.value}\nPesan: ${pesan.value}`
  );
  window.open(`https://wa.me/${WA_NUMBER}?text=${teks}`, "_blank");

  statusEl.textContent = "Membuka WhatsApp untuk mengirim pesan...";
  statusEl.classList.add("show", "success");
  form.reset();
});

renderProducts();