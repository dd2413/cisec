// ===== CISEC PBU — Data LOI & MOU (Berdasarkan folder LOI & MOU) =====

const loiMouData = [
  { id: 1,  organisasi: "COC",                                                        fail: "COC.pdf",                                                      jenis: "LOI", tarikh_tandatangan: "",           tarikh_tamat: "",           tempoh: "",          sektor: "Industri",    status: "Aktif" },
  { id: 2,  organisasi: "IBM Malaysia Sdn Bhd (LOI)",                                 fail: "IBM.pdf",                                                      jenis: "LOI", tarikh_tandatangan: "",           tarikh_tamat: "",           tempoh: "",          sektor: "Industri",    status: "Aktif" },
  { id: 3,  organisasi: "GIG",                                                        fail: "LOI GIG.pdf",                                                  jenis: "LOI", tarikh_tandatangan: "",           tarikh_tamat: "",           tempoh: "",          sektor: "Industri",    status: "Aktif" },
  { id: 4,  organisasi: "KITAB",                                                      fail: "LOI KITAB.pdf",                                                jenis: "LOI", tarikh_tandatangan: "",           tarikh_tamat: "",           tempoh: "",          sektor: "Pendidikan",  status: "Aktif" },
  { id: 5,  organisasi: "MRM",                                                        fail: "LOI MRM.pdf",                                                  jenis: "LOI", tarikh_tandatangan: "",           tarikh_tamat: "",           tempoh: "",          sektor: "Industri",    status: "Aktif" },
  { id: 6,  organisasi: "Universiti Muhammadiyah",                                    fail: "LOI MUHAMMADIYAH.pdf",                                         jenis: "LOI", tarikh_tandatangan: "",           tarikh_tamat: "",           tempoh: "",          sektor: "Pendidikan",  status: "Aktif" },
  { id: 7,  organisasi: "P LOKH",                                                     fail: "LOI P LOKH.pdf",                                               jenis: "LOI", tarikh_tandatangan: "",           tarikh_tamat: "",           tempoh: "",          sektor: "Industri",    status: "Aktif" },
  { id: 8,  organisasi: "PEKA",                                                       fail: "LOI PEKA.pdf",                                                 jenis: "LOI", tarikh_tandatangan: "",           tarikh_tamat: "",           tempoh: "",          sektor: "NGO",         status: "Aktif" },
  { id: 9,  organisasi: "PEREKA",                                                     fail: "LOI PEREKA.pdf",                                               jenis: "LOI", tarikh_tandatangan: "",           tarikh_tamat: "",           tempoh: "",          sektor: "Industri",    status: "Aktif" },
  { id: 10, organisasi: "Politeknik Balik Pulau Pinang & Universiti Syiah Kuala (USK)", fail: "LOI POLITEKNIK BALIK PULAU PINANG MALAYSIA AND USK.pdf",      jenis: "LOI", tarikh_tandatangan: "",           tarikh_tamat: "",           tempoh: "",          sektor: "Pendidikan",  status: "Aktif" },
  { id: 11, organisasi: "SKT",                                                        fail: "LOI SKT.pdf",                                                  jenis: "LOI", tarikh_tandatangan: "",           tarikh_tamat: "",           tempoh: "",          sektor: "Industri",    status: "Aktif" },
  { id: 12, organisasi: "SOTA",                                                       fail: "LOI SOTA.pdf",                                                 jenis: "LOI", tarikh_tandatangan: "",           tarikh_tamat: "",           tempoh: "",          sektor: "Pendidikan",  status: "Aktif" },
  { id: 13, organisasi: "Masjid Daerah",                                              fail: "MASJID DAERAH.pdf",                                            jenis: "LOI", tarikh_tandatangan: "",           tarikh_tamat: "",           tempoh: "",          sektor: "NGO",         status: "Aktif" },
  { id: 14, organisasi: "Micron Technology",                                          fail: "MICRON.pdf",                                                   jenis: "MOU", tarikh_tandatangan: "",           tarikh_tamat: "",           tempoh: "",          sektor: "Industri",    status: "Aktif" },
  { id: 15, organisasi: "IBM Malaysia Sdn Bhd (MOU)",                                 fail: "MOUIBM.pdf",                                                   jenis: "MOU", tarikh_tandatangan: "",           tarikh_tamat: "",           tempoh: "",          sektor: "Industri",    status: "Aktif" },
  { id: 16, organisasi: "PKT Logistik",                                               fail: "PKT LOGISTIK.pdf",                                             jenis: "LOI", tarikh_tandatangan: "",           tarikh_tamat: "",           tempoh: "",          sektor: "Industri",    status: "Aktif" },
];

// ===== STATISTIK =====
function getStats() {
  const total = loiMouData.length;
  const totalLOI = loiMouData.filter(d => d.jenis === "LOI").length;
  const totalMOU = loiMouData.filter(d => d.jenis === "MOU").length;
  const aktif = loiMouData.filter(d => d.status === "Aktif").length;
  const tamat = loiMouData.filter(d => d.status === "Tamat Tempoh").length;
  const proses = loiMouData.filter(d => d.status === "Dalam Proses").length;
  return { total, totalLOI, totalMOU, aktif, tamat, proses };
}

// ===== DATA CARTA — LOI & MOU per Tahun =====
function getChartDataByYear() {
  const years = ["2020", "2021", "2022", "2023", "2024", "2025"];
  const loiCounts = years.map(yr =>
    loiMouData.filter(d => d.jenis === "LOI" && d.tarikh_tandatangan.startsWith(yr)).length
  );
  const mouCounts = years.map(yr =>
    loiMouData.filter(d => d.jenis === "MOU" && d.tarikh_tandatangan.startsWith(yr)).length
  );
  return { years, loiCounts, mouCounts };
}

// ===== DATA CARTA — Taburan Status =====
function getChartDataByStatus() {
  const stats = getStats();
  return {
    labels: ["Aktif", "Tamat Tempoh", "Dalam Proses"],
    counts: [stats.aktif, stats.tamat, stats.proses]
  };
}
