import { ChevronLeft, Bell, AlertTriangle, CheckCircle2, Info, Wrench } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const notifikasi = [
  {
    id: 1, tipe: 'peringatan', waktu: '10:35', baru: true,
    judul: 'Turbiditas Tinggi',
    pesan: 'Level turbiditas air mencapai 8.3 NTU. Filter pipa utama perlu diperiksa.',
  },
  {
    id: 2, tipe: 'info', waktu: '09:00', baru: true,
    judul: 'Giliran Air Dimulai Pukul 10:00',
    pesan: 'Alokasi 960 liter untuk petak B-04. Pastikan saluran terbuka sebelum pukul 10:00.',
  },
  {
    id: 3, tipe: 'sukses', waktu: 'Kemarin 11:25', baru: false,
    judul: 'Data Berhasil Disinkronkan',
    pesan: '1 catatan pemakaian berhasil dikirim ke gateway.',
  },
  {
    id: 4, tipe: 'perawatan', waktu: 'Senin 08:00', baru: false,
    judul: 'Jadwal Perawatan Filter',
    pesan: 'Filter dijadwalkan dibersihkan Rabu ini. Distribusi air tetap berjalan normal.',
  },
  {
    id: 5, tipe: 'info', waktu: 'Senin 07:00', baru: false,
    judul: 'Jadwal Minggu Ini Tersedia',
    pesan: 'Jadwal distribusi air 7–13 Juli telah ditetapkan oleh pengurus.',
  },
];

const tipeConfig = {
  peringatan: { bg: 'bg-yellow-50',  border: 'border-yellow-200',  icon: <AlertTriangle size={18} className="text-yellow-500" />, dot: 'bg-yellow-400' },
  info:       { bg: 'bg-blue-50',    border: 'border-blue-200',    icon: <Info size={18} className="text-blue-500" />,           dot: 'bg-blue-400' },
  sukses:     { bg: 'bg-green-50',   border: 'border-green-200',   icon: <CheckCircle2 size={18} className="text-green-500" />,   dot: 'bg-green-400' },
  perawatan:  { bg: 'bg-purple-50',  border: 'border-purple-200',  icon: <Wrench size={18} className="text-purple-500" />,       dot: 'bg-purple-400' },
};

export default function NotifikasiPetani() {
  const navigate = useNavigate();
  const baru = notifikasi.filter(n => n.baru);
  const lama  = notifikasi.filter(n => !n.baru);

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      <div className="bg-white border-b border-gray-100 px-4 pt-12 pb-4">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate('/petani')} className="p-1 -ml-1 text-gray-600">
            <ChevronLeft size={22} />
          </button>
          <h1 className="text-lg font-bold text-gray-900">Notifikasi</h1>
          {baru.length > 0 && (
            <span className="ml-auto bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
              {baru.length} baru
            </span>
          )}
        </div>
      </div>

      <div className="px-4 py-4 space-y-4">
        {baru.length > 0 && (
          <div>
            <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Baru</h2>
            <div className="space-y-2">
              {baru.map(n => {
                const cfg = tipeConfig[n.tipe];
                return (
                  <div key={n.id} className={`border rounded-2xl p-3 flex gap-3 ${cfg.bg} ${cfg.border}`}>
                    <div className="shrink-0 mt-0.5">{cfg.icon}</div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-sm font-semibold text-gray-800">{n.judul}</p>
                        <span className="text-xs text-gray-400 shrink-0">{n.waktu}</span>
                      </div>
                      <p className="text-xs text-gray-600 mt-0.5 leading-relaxed">{n.pesan}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        <div>
          <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Sebelumnya</h2>
          <div className="space-y-2">
            {lama.map(n => {
              const cfg = tipeConfig[n.tipe];
              return (
                <div key={n.id} className="bg-white border border-gray-100 rounded-2xl p-3 flex gap-3">
                  <div className="shrink-0 mt-0.5 opacity-60">{cfg.icon}</div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm font-medium text-gray-700">{n.judul}</p>
                      <span className="text-xs text-gray-400 shrink-0">{n.waktu}</span>
                    </div>
                    <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">{n.pesan}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
