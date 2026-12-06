import { Settings, Info, Edit2, CheckCircle2 } from 'lucide-react';
import { useState } from 'react';

const aturanDefault = [
  {
    id: 'A-01',
    nama: 'Alokasi Proporsional',
    deskripsi: 'Volume air per giliran = (luas petak / total luas) × debit tersedia × durasi.',
    aktif: true,
    kategori: 'alokasi',
  },
  {
    id: 'A-02',
    nama: 'Peringatan Turbiditas',
    deskripsi: 'Jika turbiditas > 10 NTU, kirim peringatan perawatan filter ke pengurus.',
    aktif: true,
    kategori: 'perawatan',
  },
  {
    id: 'A-03',
    nama: 'Jadwal Rotasi',
    deskripsi: 'Urutan giliran air berdasarkan nomor petak (A-01 → D-08), berulang setiap hari.',
    aktif: true,
    kategori: 'jadwal',
  },
  {
    id: 'A-04',
    nama: 'Batas Level Kritis',
    deskripsi: 'Jika level reservoir < 20%, hentikan distribusi dan notifikasi pengurus.',
    aktif: true,
    kategori: 'keamanan',
  },
  {
    id: 'A-05',
    nama: 'Peringatan Baterai Node',
    deskripsi: 'Jika baterai node < 20%, kirim pengingat penggantian baterai.',
    aktif: false,
    kategori: 'perawatan',
  },
];

const kategoriColor = {
  alokasi:    'bg-blue-100 text-blue-700',
  perawatan:  'bg-yellow-100 text-yellow-700',
  jadwal:     'bg-purple-100 text-purple-700',
  keamanan:   'bg-red-100 text-red-700',
};

export default function AturanDashboard() {
  const [aturan, setAturan] = useState(aturanDefault);

  function toggle(id) {
    setAturan(prev => prev.map(a => a.id === id ? { ...a, aktif: !a.aktif } : a));
  }

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Aturan Alokasi</h1>
        <p className="text-gray-500 text-sm">Mesin rekomendasi berbasis aturan</p>
      </div>

      {/* Info box */}
      <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4 flex gap-3">
        <Info size={18} className="text-blue-500 shrink-0 mt-0.5" />
        <div>
          <p className="text-sm font-semibold text-blue-800">Aturan Berbasis Transparansi</p>
          <p className="text-xs text-blue-600 mt-1 leading-relaxed">
            Setiap keputusan alokasi air dapat ditelusuri ke aturan yang tercatat di sini.
            Aturan hanya dapat diubah oleh pengurus dan tercatat dalam log perubahan.
          </p>
        </div>
      </div>

      {/* Aturan cards */}
      <div className="space-y-3">
        {aturan.map(a => (
          <div key={a.id} className={`card border transition-opacity ${!a.aktif ? 'opacity-50' : ''}`}>
            <div className="flex items-start justify-between gap-3">
              <div className="flex-1">
                <div className="flex items-center gap-2 flex-wrap mb-1">
                  <span className="font-semibold text-gray-800 text-sm">{a.nama}</span>
                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${kategoriColor[a.kategori]}`}>
                    {a.kategori}
                  </span>
                  <span className="text-xs text-gray-400">{a.id}</span>
                </div>
                <p className="text-sm text-gray-600 leading-relaxed">{a.deskripsi}</p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button className="p-1.5 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100">
                  <Edit2 size={14} />
                </button>
                {/* Toggle switch */}
                <button
                  onClick={() => toggle(a.id)}
                  className={`w-11 h-6 rounded-full transition-colors relative ${a.aktif ? 'bg-primary-500' : 'bg-gray-200'}`}
                >
                  <span className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-transform
                    ${a.aktif ? 'translate-x-6' : 'translate-x-1'}`} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add rule */}
      <div className="card border-dashed border-2 border-gray-200 flex flex-col items-center justify-center py-8 gap-2 text-gray-400 cursor-pointer hover:border-primary-300 hover:text-primary-500 transition-colors">
        <Settings size={24} />
        <p className="text-sm font-medium">Tambah Aturan Baru</p>
        <p className="text-xs">Hubungi pengurus untuk menambah atau memodifikasi aturan</p>
      </div>
    </div>
  );
}
