// Mock data for SIRAMKOM UI prototype

export const currentUser = {
  id_user: 1,
  nama: 'Pak Budi Santoso',
  role: 'petani',
  petak: 'B-04',
  luas: 0.8, // hektar
};

export const pengurusUser = {
  id_user: 2,
  nama: 'Bu Sari Wulandari',
  role: 'pengurus',
};

export const reservoirStatus = {
  level_air: 72,       // persen
  debit: 4.2,          // liter/detik
  turbiditas: 8.3,     // NTU
  status: 'normal',    // normal | warning | critical
  last_update: '14:35',
  online: true,
};

export const jadwalHariIni = [
  { id_jadwal: 1, petak: 'A-01', pemilik: 'Pak Ahmad',      waktu_mulai: '05:00', waktu_selesai: '06:30', volume: 1200, status: 'selesai' },
  { id_jadwal: 2, petak: 'A-02', pemilik: 'Bu Ngatini',     waktu_mulai: '06:30', waktu_selesai: '07:45', volume: 900,  status: 'selesai' },
  { id_jadwal: 3, petak: 'B-03', pemilik: 'Pak Hendra',     waktu_mulai: '08:00', waktu_selesai: '09:30', volume: 1100, status: 'selesai' },
  { id_jadwal: 4, petak: 'B-04', pemilik: 'Pak Budi',       waktu_mulai: '10:00', waktu_selesai: '11:20', volume: 960,  status: 'aktif' },
  { id_jadwal: 5, petak: 'C-05', pemilik: 'Bu Rahayu',      waktu_mulai: '12:00', waktu_selesai: '13:15', volume: 850,  status: 'menunggu' },
  { id_jadwal: 6, petak: 'C-06', pemilik: 'Pak Sumarno',    waktu_mulai: '13:30', waktu_selesai: '15:00', volume: 1050, status: 'menunggu' },
  { id_jadwal: 7, petak: 'D-07', pemilik: 'Bu Lastri',      waktu_mulai: '15:30', waktu_selesai: '16:45', volume: 870,  status: 'menunggu' },
  { id_jadwal: 8, petak: 'D-08', pemilik: 'Pak Joko',       waktu_mulai: '17:00', waktu_selesai: '18:15', volume: 920,  status: 'menunggu' },
];

export const petakSaya = jadwalHariIni.find(j => j.petak === 'B-04');

export const logPemakaian = [
  { id: 1, tanggal: '2026-07-07', petak: 'B-04', volume_actual: 970,  volume_rencana: 960,  status_sinkron: 1 },
  { id: 2, tanggal: '2026-07-05', petak: 'B-04', volume_actual: 940,  volume_rencana: 960,  status_sinkron: 1 },
  { id: 3, tanggal: '2026-07-03', petak: 'B-04', volume_actual: 980,  volume_rencana: 960,  status_sinkron: 1 },
  { id: 4, tanggal: '2026-07-01', petak: 'B-04', volume_actual: 955,  volume_rencana: 960,  status_sinkron: 0 }, // belum sinkron
  { id: 5, tanggal: '2026-06-29', petak: 'B-04', volume_actual: 1010, volume_rencana: 960,  status_sinkron: 1 },
];

export const antreanOffline = [
  { id: 'q1', tanggal: '2026-07-01', volume_actual: 955, catatan: 'Filter sedikit kotor' },
];

export const sensorHistory = [
  { waktu: '08:00', level_air: 78, debit: 4.5, turbiditas: 7.1 },
  { waktu: '08:30', level_air: 76, debit: 4.4, turbiditas: 7.3 },
  { waktu: '09:00', level_air: 74, debit: 4.3, turbiditas: 7.8 },
  { waktu: '09:30', level_air: 73, debit: 4.2, turbiditas: 8.0 },
  { waktu: '10:00', level_air: 72, debit: 4.2, turbiditas: 8.3 },
  { waktu: '10:30', level_air: 71, debit: 4.1, turbiditas: 8.5 },
  { waktu: '11:00', level_air: 70, debit: 4.0, turbiditas: 8.6 },
  { waktu: '11:30', level_air: 69, debit: 3.9, turbiditas: 9.0 },
];

export const rekomendasi = [
  {
    id: 1,
    tipe: 'perawatan',
    prioritas: 'sedang',
    judul: 'Bersihkan Filter Pipa Utama',
    pesan: 'Turbiditas air mencapai 8.3 NTU. Sebaiknya filter diperiksa dalam 2 hari ke depan.',
    waktu: '10:35',
  },
  {
    id: 2,
    tipe: 'alokasi',
    prioritas: 'info',
    judul: 'Giliran Air Anda: 10:00–11:20',
    pesan: 'Alokasi 960 liter untuk petak B-04 (0.8 ha). Pastikan saluran petak terbuka sebelum waktu mulai.',
    waktu: '09:00',
  },
];

// Dashboard data
export const dashboardStats = {
  total_petak: 12,
  petak_aktif: 1,
  total_air_hari_ini: 7850, // liter
  efisiensi_minggu: 94,     // persen
  node_online: true,
  last_sync: '14:35',
};

export const distribusiMingguan = [
  { hari: 'Sen', volume: 7200, efisiensi: 92 },
  { hari: 'Sel', volume: 7500, efisiensi: 95 },
  { hari: 'Rab', volume: 6900, efisiensi: 91 },
  { hari: 'Kam', volume: 7800, efisiensi: 96 },
  { hari: 'Jum', volume: 7400, efisiensi: 93 },
  { hari: 'Sab', volume: 7850, efisiensi: 94 },
  { hari: 'Min', volume: 0,    efisiensi: 0 },
];

export const logPerawatan = [
  { id: 1, tanggal: '2026-07-05', komponen: 'Filter Pipa Utama', aksi: 'Dibersihkan',         teknisi: 'Pak Hendra', status: 'selesai' },
  { id: 2, tanggal: '2026-06-28', komponen: 'Sensor Level Air',  aksi: 'Dikalibrasi',          teknisi: 'Bu Sari',    status: 'selesai' },
  { id: 3, tanggal: '2026-06-20', komponen: 'Pompa Utama',       aksi: 'Pengecekan rutin',     teknisi: 'Pak Ahmad',  status: 'selesai' },
  { id: 4, tanggal: '2026-07-07', komponen: 'Filter Pipa Utama', aksi: 'Perlu dibersihkan',    teknisi: '-',          status: 'menunggu' },
];

export const petakList = [
  { petak: 'A-01', pemilik: 'Pak Ahmad',   luas: 1.0, volume_musim: 14400, iuran: 150000, lunas: true },
  { petak: 'A-02', pemilik: 'Bu Ngatini',  luas: 0.7, volume_musim: 10080, iuran: 105000, lunas: true },
  { petak: 'B-03', pemilik: 'Pak Hendra',  luas: 0.9, volume_musim: 12960, iuran: 135000, lunas: true },
  { petak: 'B-04', pemilik: 'Pak Budi',    luas: 0.8, volume_musim: 11520, iuran: 120000, lunas: false },
  { petak: 'C-05', pemilik: 'Bu Rahayu',   luas: 0.6, volume_musim: 8640,  iuran: 90000,  lunas: true },
  { petak: 'C-06', pemilik: 'Pak Sumarno', luas: 0.9, volume_musim: 12960, iuran: 135000, lunas: true },
  { petak: 'D-07', pemilik: 'Bu Lastri',   luas: 0.7, volume_musim: 10080, iuran: 105000, lunas: false },
  { petak: 'D-08', pemilik: 'Pak Joko',    luas: 0.8, volume_musim: 11520, iuran: 120000, lunas: true },
];
