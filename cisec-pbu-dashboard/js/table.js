// ===== CISEC PBU — Table & Filter Logic =====

function formatDate(dateStr) {
  if (!dateStr) return "—";
  const d = new Date(dateStr);
  return d.toLocaleDateString("ms-MY", { day: "2-digit", month: "short", year: "numeric" });
}

function getBadgeStatus(status) {
  if (status === "Aktif") return `<span class="badge-aktif">Aktif</span>`;
  if (status === "Tamat Tempoh") return `<span class="badge-tamat">Tamat Tempoh</span>`;
  if (status === "Dalam Proses") return `<span class="badge-proses">Dalam Proses</span>`;
  return `<span>${status}</span>`;
}

function getBadgeJenis(jenis) {
  if (jenis === "LOI") return `<span class="jenis-loi">LOI</span>`;
  if (jenis === "MOU") return `<span class="jenis-mou">MOU</span>`;
  return `<span>${jenis}</span>`;
}

function renderTable(data) {
  const tbody = document.getElementById("loiMouTableBody");
  const countEl = document.getElementById("recordCount");

  if (!data || data.length === 0) {
    tbody.innerHTML = `<tr class="empty-row"><td colspan="8">Tiada rekod ditemui.</td></tr>`;
    countEl.textContent = "0 rekod";
    return;
  }

  countEl.textContent = `${data.length} rekod`;

  tbody.innerHTML = data.map((row, i) => `
    <tr>
      <td style="color: #64748b;">${i + 1}</td>
      <td style="font-weight:500;">${row.organisasi}</td>
      <td>${getBadgeJenis(row.jenis)}</td>
      <td style="color: #cbd5e1;">${formatDate(row.tarikh_tandatangan)}</td>
      <td style="color: #cbd5e1;">${formatDate(row.tarikh_tamat)}</td>
      <td style="color: #94a3b8;">${row.sektor}</td>
      <td>${getBadgeStatus(row.status)}</td>
      <td style="text-align:center;">${row.fail ? `<a href="LOI %26 MOU/${encodeURIComponent(row.fail)}" target="_blank" title="Buka ${row.fail}" style="color:#3b82f6;font-size:1.1rem;"><i class="bi bi-file-earmark-pdf-fill"></i></a>` : "—"}</td>
    </tr>
  `).join("");
}

function applyFilters() {
  const jenisVal = document.getElementById("filterJenis").value;
  const statusVal = document.getElementById("filterStatus").value;
  const carian = document.getElementById("searchOrg").value.toLowerCase().trim();

  const filtered = loiMouData.filter(row => {
    const matchJenis = jenisVal === "Semua" || row.jenis === jenisVal;
    const matchStatus = statusVal === "Semua" || row.status === statusVal;
    const matchCarian = row.organisasi.toLowerCase().includes(carian);
    return matchJenis && matchStatus && matchCarian;
  });

  renderTable(filtered);
}

function renderSummaryCards() {
  const stats = getStats();
  document.getElementById("statTotal").textContent = stats.total;
  document.getElementById("statLOI").textContent = stats.totalLOI;
  document.getElementById("statMOU").textContent = stats.totalMOU;
  document.getElementById("statAktif").textContent = stats.aktif;
  document.getElementById("statTamat").textContent = stats.tamat;
  document.getElementById("statProses").textContent = stats.proses;
}

// ===== INIT =====
document.addEventListener("DOMContentLoaded", function () {
  renderSummaryCards();
  renderTable(loiMouData);
  initCharts();

  document.getElementById("filterJenis").addEventListener("change", applyFilters);
  document.getElementById("filterStatus").addEventListener("change", applyFilters);
  document.getElementById("searchOrg").addEventListener("input", applyFilters);
});
