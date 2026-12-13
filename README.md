# 💧 SIRAMKOM

**Sistem Pendukung Keputusan Irigasi Komunal Hemat Daya Berbasis IoT dan Offline-First untuk Pertanian Industrial Berkelanjutan**

> Prototipe UI/UX — Universitas Jember, Fakultas Ilmu Komputer, 2026
> Disusun oleh: **Dias Faizullah Parvez** (252410103061)

---

## Latar Belakang

Mayoritas kawasan pertanian di Indonesia menghadapi keterbatasan infrastruktur digital: sinyal seluler tidak stabil, listrik tidak selalu tersedia, dan sensor IoT berbiaya tinggi. Sistem irigasi berbasis *cloud-only* yang ada di pasaran tidak dapat beroperasi dalam kondisi ini — setiap pembacaan sensor harus diunggah ke server jarak jauh, sehingga sistem berhenti total ketika koneksi terputus.

SIRAMKOM membalik logika tersebut. Komputasi dan pengambilan keputusan dilakukan **sedekat mungkin dengan lapangan**. Konektivitas internet berfungsi sebagai pelengkap sinkronisasi, bukan prasyarat operasional. Pendekatan ini didasarkan pada temuan empiris bahwa mekanisme *offline-first* dapat mempertahankan operasi dengan reliabilitas 98% selama periode offline 72 jam, sekaligus mengurangi konsumsi air hingga 40,1% dibandingkan irigasi tradisional.

---

## Apa itu SIRAMKOM?

SIRAMKOM adalah **sistem pendukung keputusan irigasi komunal** yang terdiri dari tiga komponen utama yang diintegrasikan dalam satu platform:

```
Node Sensor (LoRa)  →  Gateway Lokal (Raspberry Pi)  →  Aplikasi Petani & Dashboard
   Hemat Daya             SQLite + Rule Engine              Offline-First
```

### Tiga Komponen Inti

| Komponen | Fungsi | Bukti Empiris |
|---|---|---|
| **Node Monitoring Hemat Daya** | Sensor dipasang di titik kritis (reservoir, pipa utama, filter), bukan di setiap petak. Komunikasi via LoRa SX1278 dengan strategi *deep-sleep* | Konsumsi arus 83 μA dalam mode tidur; LoRa mampu mengirim data hingga 2 km dengan energi lebih rendah dari solusi 4G |
| **Aplikasi Petani Offline-First** | Semua fitur inti berjalan tanpa internet. Data tersimpan di SQLite lokal dan disinkronkan otomatis saat sinyal tersedia | Reliabilitas 98% selama 72 jam offline; referensi: FIEA Android App, AgroSync, FarmSync |
| **Mesin Rekomendasi Berbasis Aturan** | Alokasi air dihitung berdasarkan aturan proporsional yang disepakati komunal — transparan, dapat diaudit, tidak memerlukan model ML | Aturan *if-then* sebagai fallback yang selalu tersedia; referensi: AgroSense ARIA rule-based heuristic |

### Arsitektur Sistem

```
┌─────────────────────────────────┐
│  Node Sensor (Titik Kritis)     │
│  ┌────────────┐                 │
│  │Sensor      │  ESP32          │
│  │- Ultrasonik│  (Deep-Sleep)   │
│  │- Flow Meter│       │         │
│  │- Turbiditas│       ▼         │
│  └────────────┘  LoRa SX1278   │
└──────────────────────┬──────────┘
                       │ Sinyal Radio LoRa
┌──────────────────────▼──────────┐
│  Gateway Lokal                  │
│  LoRa SX1278 → Raspberry Pi     │
│  - SQLite (penyimpanan lokal)   │
│  - Rule Engine (alokasi air)    │
└──────────────────────┬──────────┘
                       │ Wi-Fi Lokal / Internet (opsional)
          ┌────────────┴────────────┐
          ▼                         ▼
  Aplikasi Petani          Dashboard Komunal
  (Android / PWA)          (Web — Pengurus)
  Offline-First
```

---

## Prototipe UI

Repositori ini berisi **prototipe antarmuka (UI/UX)** yang dibangun dengan React + Vite, memodelkan seluruh alur interaksi pengguna sesuai spesifikasi sistem SIRAMKOM.

### Teknologi

| Paket | Versi | Peran |
|---|---|---|
| React | ^18.3.1 | Library UI |
| Vite | ^8.4.0 | Build tool |
| Tailwind CSS | ^3.4.19 | Styling utility-first |
| React Router DOM | ^7.18.7 | Navigasi SPA |
| Recharts | ^3.11.3 | Grafik distribusi & sensor |
| Lucide React | ^1.88.0 | Ikon |
| @vitejs/plugin-react | ^4.3.4 | Plugin Vite untuk JSX |

### Struktur Direktori

```
SIRAMKOM/
├── src/
│   ├── data/
│   │   └── mockData.js          # Data simulasi (sensor, jadwal, petak, log)
│   ├── components/
│   │   ├── shared/
│   │   │   ├── WaterLevelGauge.jsx   # Gauge level air (SVG circular)
│   │   │   ├── StatusBadge.jsx       # Badge status dinamis
│   │   │   └── OfflineBanner.jsx     # Banner indikator offline
│   │   ├── petani/
│   │   │   └── BottomNav.jsx         # Navigasi bawah mobile
│   │   └── dashboard/
│   │       └── Sidebar.jsx           # Sidebar desktop pengurus
│   ├── layouts/
│   │   ├── PetaniLayout.jsx          # Layout mobile + BottomNav
│   │   └── DashboardLayout.jsx       # Layout desktop + Sidebar
│   ├── pages/
│   │   ├── LoginPage.jsx             # Halaman login (petani/pengurus)
│   │   ├── petani/
│   │   │   ├── BerandaPetani.jsx     # Beranda petani
│   │   │   ├── JadwalPetani.jsx      # Jadwal distribusi air
│   │   │   ├── CatatPemakaian.jsx    # Catat pemakaian + riwayat
│   │   │   ├── NotifikasiPetani.jsx  # Notifikasi personal
│   │   │   └── ProfilPetani.jsx      # Profil & statistik petak
│   │   └── dashboard/
│   │       ├── BerandaDashboard.jsx  # Dashboard utama pengurus
│   │       ├── SensorDashboard.jsx   # Monitoring node sensor
│   │       ├── JadwalDashboard.jsx   # Kelola jadwal distribusi
│   │       ├── PetakDashboard.jsx    # Daftar petak & iuran
│   │       ├── PerawatanDashboard.jsx # Log perawatan infrastruktur
│   │       └── AturanDashboard.jsx   # Kelola aturan rule-based
│   ├── App.jsx                       # Routing utama
│   ├── main.jsx                      # Entry point
│   └── index.css                     # Tailwind + custom utilities
├── vite.config.js
├── tailwind.config.js
├── package.json
└── index.html
```

---

## Fitur per Halaman

### 🔐 Login
- Pemilihan role **Petani** atau **Pengurus** sebelum masuk
- Form menyesuaikan label sesuai role yang dipilih
- Redirect otomatis ke tampilan yang sesuai setelah login

---

### 👨‍🌾 Aplikasi Petani (Mobile-First)

Dirancang dengan prinsip *low-literacy*: ikon besar, teks minimal, semua fitur inti berjalan tanpa internet.

#### Beranda
- Status reservoir real-time: level air (gauge %), debit (L/dtk), turbiditas (NTU)
- Kartu giliran air hari ini: jam, volume, status dengan animasi pulsa saat aktif
- Rekomendasi otomatis dari mesin aturan
- Banner antrean data offline

#### Jadwal
- Timeline distribusi harian seluruh petak dikelompokkan: Jalan → Menunggu → Selesai
- Petak milik petani yang login ditandai khusus

#### Catat Pemakaian
- Input volume aktual dengan tombol preset cepat (800/900/960/1000 L)
- **Simpan Offline**: data masuk antrean SQLite lokal jika tidak ada sinyal
- **Simpan & Kirim**: langsung ke gateway jika online
- Tab Riwayat: 7 catatan terakhir + selisih rencana vs aktual + status sinkronisasi

#### Notifikasi
- Pesan dari sistem dikelompokkan: Baru dan Sebelumnya
- Empat tipe pesan: Peringatan ⚠️, Info ℹ️, Sukses ✅, Perawatan 🔧

#### Profil
- Statistik petak: total air terpakai, efisiensi musim ini
- Informasi iuran dan status lunas/belum

---

### 🏛️ Dashboard Komunal (Pengurus)

Sidebar tetap di desktop, hamburger menu di mobile.

#### Beranda
- 4 kartu statistik: total air, efisiensi, progress jadwal, jumlah petak
- Bar chart distribusi air mingguan
- Panel reservoir live + rekomendasi sistem

#### Data Sensor
- Gauge + kartu pembacaan live untuk level, debit, dan turbiditas
- Line chart 3 parameter dalam 4 jam terakhir
- Tabel status semua node: lokasi, tipe sensor, persentase baterai (progress bar), status online

#### Jadwal Distribusi
- Tabel lengkap seluruh jadwal hari ini dengan status real-time
- Form tambah jadwal baru: petak, volume, jam mulai–selesai

#### Daftar Petak
- Tabel semua anggota: luas lahan, alokasi air per musim, iuran, status lunas
- Pencarian real-time berdasarkan nomor petak atau nama pemilik

#### Log Perawatan
- Catatan kegiatan perawatan per komponen (filter, pompa, sensor, node)
- Form tambah log: komponen, aksi, teknisi, tanggal
- Status Selesai / Menunggu tindakan

#### Aturan Alokasi
- Daftar aturan *rule-based* dengan kategori: alokasi, jadwal, perawatan, keamanan
- Toggle aktif/nonaktif per aturan — dasar transparansi keputusan komunal
- Panel informasi: setiap keputusan alokasi air dapat ditelusuri ke aturan yang tercatat

---

### Akses per Role

| Fitur | Petani | Pengurus |
|---|:---:|:---:|
| Lihat status reservoir | ✅ | ✅ |
| Lihat jadwal giliran air | ✅ | ✅ |
| Catat pemakaian air (offline) | ✅ | ❌ |
| Sinkronisasi data offline | ✅ | ❌ |
| Notifikasi personal | ✅ | ❌ |
| Profil & statistik petak | ✅ | ❌ |
| Dashboard komunal penuh | ❌ | ✅ |
| Monitoring sensor semua node | ❌ | ✅ |
| Kelola jadwal distribusi | ❌ | ✅ |
| Kelola daftar & iuran petak | ❌ | ✅ |
| Catat log perawatan | ❌ | ✅ |
| Kelola aturan alokasi air | ❌ | ✅ |

---

## Cara Menjalankan

### Prasyarat

Pastikan sudah terinstal:
- [Node.js](https://nodejs.org/) versi **18 atau lebih baru**
- npm (sudah termasuk saat instalasi Node.js)

Cek versi dengan:
```bash
node -v
npm -v
```

---

### Langkah Instalasi

**1. Clone repositori**
```bash
git clone https://github.com/<username>/SIRAMKOM.git
cd SIRAMKOM
```

**2. Install dependensi**
```bash
npm install --legacy-peer-deps
```

> Flag `--legacy-peer-deps` diperlukan karena Vite 8 menggunakan peer deps yang belum sepenuhnya kompatibel dengan beberapa paket.

**3. Jalankan development server**
```bash
npm run dev
```

**4. Buka di browser**
```
http://localhost:5173
```

---

### Akun Demo

| Role | Username | Password |
|---|---|---|
| Petani | Pak Budi / B-04 | siramkom123 |
| Pengurus | pengurus | siramkom123 |

Pilih role di halaman login, lalu klik **Masuk**.

---

### Perintah Lain

| Perintah | Fungsi |
|---|---|
| `npm run dev` | Jalankan development server (hot reload) |
| `npm run build` | Build untuk produksi ke folder `dist/` |
| `npm run preview` | Preview hasil build produksi secara lokal |

---

## Referensi

Prototipe ini dibangun berdasarkan kajian literatur dalam makalah SIRAMKOM. Referensi utama:

1. **Phan, T. D. K., & Vu, V. T. (2024).** LoRaWAN-based remote monitoring and control system for canal gates of paddy field irrigation systems. *Vietnam Journal of Science and Technology, 62*(4). — Dasar pemilihan LoRa sebagai protokol komunikasi hemat energi jarak jauh.

2. **Kumwenda, L., Chipula, G., & Kumambala, P. G. (2025).** FIEA: An Android tool for sustainable furrow irrigation. *Smart Agricultural Technology, 13*, 101704. — Referensi implementasi aplikasi Android offline-first untuk pertanian.

3. **Zhang, Y., et al. (2025).** Research and development of an IoT smart irrigation system for farmland based on LoRa and edge computing. *Agronomy, 15*(2), 366. — Dasar arsitektur edge computing dengan gateway lokal sebagai pusat keputusan.

4. **Abdi, A. P., et al. (2024).** Community-based irrigation management in Indonesia. *IOP Conference Series: Earth and Environmental Science, 1318*, 012015. — Landasan tata kelola irigasi komunal berbasis aturan di Indonesia.

5. **Bancin, H. D., et al. (2025).** Breaking barriers to digital adoption: A case study of paddy farmers in West Kalimantan. *Jurnal AGRISEP, 24*(02), 757–776. — Dasar desain antarmuka *low-literacy* untuk petani kecil Indonesia.

6. **Maqood, I., et al. (2026).** A multimodal AI-based decision support framework for precision agriculture. *CABI Agriculture and Bioscience, 7*(1). — Referensi fallback rule-based sebagai fondasi keputusan tanpa ML.

7. **Daniels, C., et al. (2025).** TinyML-enabled IoT for sustainable precision irrigation. *arXiv*. — Dasar konsep inferensi lokal pada gateway tanpa ketergantungan cloud.

---

## Status Pengembangan

| Komponen | Status |
|---|---|
| Prototipe UI Aplikasi Petani | ✅ Selesai |
| Prototipe UI Dashboard Komunal | ✅ Selesai |
| Mock data simulasi sensor & jadwal | ✅ Selesai |
| Firmware Node Sensor (ESP32 + LoRa) | 🔄 Rencana |
| Backend Gateway (Raspberry Pi + SQLite) | 🔄 Rencana |
| Rule Engine alokasi air | 🔄 Rencana |
| API sinkronisasi offline | 🔄 Rencana |
| Pengujian lapangan kelompok tani | 🔄 Rencana |

---

## Lisensi

Proyek ini dibuat untuk keperluan akademik PKM-KC (Program Kreativitas Mahasiswa — Karsa Cipta).

© 2026 Dias Faizullah Parvez · Universitas Jember
