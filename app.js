const db = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

const form = document.getElementById("form-anggota");
const tabelBody = document.getElementById("tabel-anggota");
const totalEl = document.getElementById("total-anggota");
const searchInput = document.getElementById("cari-anggota");

let semuaAnggota = [];

async function muatAnggota() {
  const { data, error } = await db
    .from("anggota_komunitas")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Gagal memuat data:", error);
    return;
  }

  semuaAnggota = data || [];
  renderTabel(semuaAnggota);
}

function renderTabel(daftar) {
  totalEl.textContent = daftar.length;
  tabelBody.innerHTML = daftar
    .map(
      (item) => `
      <tr class="border-b hover:bg-slate-50">
        <td class="p-3 font-medium">${item.nama_lengkap}${item.nama_panggilan ? ` (${item.nama_panggilan})` : ""}</td>
        <td class="p-3">${item.asal_daerah}</td>
        <td class="p-3">${item.domisili_bali}</td>
        <td class="p-3">${item.no_wa}</td>
        <td class="p-3">${item.pekerjaan || "-"}</td>
        <td class="p-3">${item.status_keaktifan}</td>
      </tr>
    `
    )
    .join("");
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const payload = {
    nama_lengkap: document.getElementById("nama_lengkap").value.trim(),
    nama_panggilan: document.getElementById("nama_panggilan").value.trim() || null,
    asal_daerah: document.getElementById("asal_daerah").value.trim(),
    domisili_bali: document.getElementById("domisili_bali").value.trim(),
    no_wa: document.getElementById("no_wa").value.trim(),
    pekerjaan: document.getElementById("pekerjaan").value.trim() || null,
    status_keaktifan: document.getElementById("status_keaktifan").value,
    catatan: document.getElementById("catatan").value.trim() || null,
  };

  const { error } = await db.from("anggota_komunitas").insert([payload]);
  if (error) {
    alert("Gagal menyimpan data: " + error.message);
    return;
  }

  form.reset();
  muatAnggota();
});

searchInput.addEventListener("input", (e) => {
  const q = e.target.value.toLowerCase().trim();
  const hasil = semuaAnggota.filter(
    (item) =>
      item.nama_lengkap.toLowerCase().includes(q) ||
      item.asal_daerah.toLowerCase().includes(q) ||
      item.domisili_bali.toLowerCase().includes(q) ||
      (item.pekerjaan && item.pekerjaan.toLowerCase().includes(q))
  );
  renderTabel(hasil);
});

muatAnggota();
