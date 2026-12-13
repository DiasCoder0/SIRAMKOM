import { Droplets, Wifi, WifiOff, ChevronRight, AlertTriangle, CheckCircle2, Clock } from 'lucide-react';
import { currentUser, reservoirStatus, petakSaya, rekomendasi, antreanOffline } from '../../data/mockData';
import { WaterLevelGauge } from '../../components/shared/WaterLevelGauge';
import { OfflineBanner } from '../../components/shared/OfflineBanner';
import { useNavigate } from 'react-router-dom';

const isOffline = false; // simulate online

function RekomendasiCard({ item }) {
  const icon = item.tipe === 'perawatan'
    ? <AlertTriangle size={18} className="text-yellow-500 shrink-0 mt-0.5" />
    : <CheckCircle2 size={18} className="text-primary-500 shrink-0 mt-0.5" />;

  const bg = item.tipe === 'perawatan' ? 'bg-yellow-50 border-yellow-200' : 'bg-primary-50 border-primary-200';

  return (
    <div className={`border rounded-xl p-3 flex gap-2 ${bg}`}>
      {icon}
      <div>
        <p className="text-sm font-semibold text-gray-800">{item.judul}</p>
        <p className="text-xs text-gray-600 mt-0.5 leading-relaxed">{item.pesan}</p>
      </div>
    </div>
  );
}

export default function BerandaPetani() {
  const navigate = useNavigate();

  const statusColor = {
    normal:   'text-green-600',
    warning:  'text-yellow-600',
    critical: 'text-red-600',
  }[reservoirStatus.status];

  const statusLabel = {
    normal:   'Kondisi Normal',
    warning:  'Perlu Perhatian',
    critical: 'Kritis!',
  }[reservoirStatus.status];

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      {isOffline && <OfflineBanner queueCount={antreanOffline.length} />}

      {/* Header */}
      <div className="bg-primary-700 text-white px-4 pt-12 pb-16 relative overflow-hidden">
        <div className="absolute -right-8 -top-8 w-40 h-40 rounded-full bg-primary-600 opacity-50" />
        <div className="absolute -right-4 -bottom-12 w-56 h-56 rounded-full bg-primary-800 opacity-40" />
        <div className="relative">
          <div className="flex items-center justify-between mb-1">
            <span className="text-primary-200 text-sm">Selamat pagi,</span>
            <div className="flex items-center gap-1 text-xs">
              {reservoirStatus.online
                ? <><Wifi size={12} className="text-green-300" /><span className="text-green-300">Online</span></>
                : <><WifiOff size={12} className="text-orange-300" /><span className="text-orange-300">Offline</span></>
              }
            </div>
          </div>
          <h1 className="text-xl font-bold">{currentUser.nama}</h1>
          <p className="text-primary-200 text-sm mt-1">Petak {currentUser.petak} · {currentUser.luas} ha</p>
        </div>
      </div>

      <div className="px-4 -mt-10 space-y-4">
        {/* Reservoir Card */}
        <div className="card">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Droplets size={18} className="text-water" />
              <span className="font-semibold text-gray-800">Reservoir Utama</span>
            </div>
            <span className={`text-xs font-semibold ${statusColor}`}>{statusLabel}</span>
          </div>
          <div className="flex items-center gap-4">
            <WaterLevelGauge level={reservoirStatus.level_air} size="lg" />
            <div className="flex-1 space-y-3">
              <div>
                <p className="text-xs text-gray-500">Debit Air</p>
                <p className="text-lg font-bold text-gray-800">{reservoirStatus.debit} <span className="text-sm font-normal text-gray-500">L/dtk</span></p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Turbiditas</p>
                <p className="text-lg font-bold text-gray-800">{reservoirStatus.turbiditas} <span className="text-sm font-normal text-gray-500">NTU</span></p>
              </div>
              <p className="text-xs text-gray-400">Update: {reservoirStatus.last_update}</p>
            </div>
          </div>
        </div>

        {/* Giliran Saya */}
        {petakSaya && (
          <div className="bg-blue-600 text-white rounded-2xl p-4 shadow-md">
            <div className="flex items-center gap-2 mb-2">
              <Clock size={16} className="text-blue-200" />
              <span className="text-blue-100 text-sm font-medium">Giliran Air Anda Hari Ini</span>
            </div>
            <div className="flex items-end justify-between">
              <div>
                <p className="text-2xl font-bold">{petakSaya.waktu_mulai} – {petakSaya.waktu_selesai}</p>
                <p className="text-blue-200 text-sm mt-1">Volume: {petakSaya.volume} liter</p>
              </div>
              <span className={`text-xs font-bold px-3 py-1.5 rounded-full ${
                petakSaya.status === 'aktif' ? 'bg-green-400 text-green-900 animate-pulse' :
                petakSaya.status === 'selesai' ? 'bg-blue-400 text-blue-900' :
                'bg-blue-800 text-blue-200'
              }`}>
                {petakSaya.status === 'aktif' ? '● Jalan' : petakSaya.status === 'selesai' ? 'Selesai' : 'Menunggu'}
              </span>
            </div>
          </div>
        )}

        {/* Rekomendasi */}
        <div>
          <h2 className="text-sm font-semibold text-gray-600 mb-2">Rekomendasi Sistem</h2>
          <div className="space-y-2">
            {rekomendasi.map(r => <RekomendasiCard key={r.id} item={r} />)}
          </div>
        </div>

        {/* Quick actions */}
        <div className="grid grid-cols-2 gap-3">
          <button onClick={() => navigate('/petani/jadwal')} className="card flex items-center justify-between active:scale-95 transition-transform">
            <div>
              <p className="text-xs text-gray-500">Jadwal</p>
              <p className="font-semibold text-sm">Lihat Semua</p>
            </div>
            <ChevronRight size={18} className="text-gray-400" />
          </button>
          <button onClick={() => navigate('/petani/catat')} className="card flex items-center justify-between active:scale-95 transition-transform">
            <div>
              <p className="text-xs text-gray-500">Catat</p>
              <p className="font-semibold text-sm">Pemakaian Air</p>
            </div>
            <ChevronRight size={18} className="text-gray-400" />
          </button>
        </div>

        {/* Offline queue info */}
        {antreanOffline.length > 0 && (
          <div className="bg-orange-50 border border-orange-200 rounded-xl p-3 flex items-center gap-3">
            <WifiOff size={18} className="text-orange-500 shrink-0" />
            <div className="flex-1">
              <p className="text-sm font-semibold text-orange-800">{antreanOffline.length} data menunggu sinkronisasi</p>
              <p className="text-xs text-orange-600">Akan dikirim otomatis saat sinyal tersedia</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
