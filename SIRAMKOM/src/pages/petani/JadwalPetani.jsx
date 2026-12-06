import { CalendarDays, Clock, Droplets, ChevronLeft } from 'lucide-react';
import { jadwalHariIni, currentUser } from '../../data/mockData';
import { useNavigate } from 'react-router-dom';

const statusStyle = {
  selesai:  { bg: 'bg-gray-50',    border: 'border-gray-200',   dot: 'bg-gray-400',   text: 'text-gray-500' },
  aktif:    { bg: 'bg-blue-50',    border: 'border-blue-300',   dot: 'bg-blue-500',   text: 'text-blue-600' },
  menunggu: { bg: 'bg-white',      border: 'border-gray-200',   dot: 'bg-orange-400', text: 'text-gray-700' },
};

function JadwalItem({ item, isMine }) {
  const s = statusStyle[item.status];
  return (
    <div className={`rounded-2xl border p-3 ${s.bg} ${s.border} ${isMine ? 'ring-2 ring-blue-400' : ''}`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className={`w-2 h-2 rounded-full ${s.dot} ${item.status === 'aktif' ? 'pulse-dot' : ''}`} />
          <span className="font-bold text-gray-800">{item.petak}</span>
          {isMine && <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full font-semibold">Petak Saya</span>}
        </div>
        <span className={`text-xs font-semibold ${s.text}`}>
          {item.status === 'aktif' ? '● Sedang Jalan' : item.status === 'selesai' ? 'Selesai' : 'Menunggu'}
        </span>
      </div>
      <p className="text-xs text-gray-500 mt-1">{item.pemilik}</p>
      <div className="flex items-center gap-4 mt-2">
        <div className="flex items-center gap-1 text-sm text-gray-700">
          <Clock size={13} className="text-gray-400" />
          {item.waktu_mulai} – {item.waktu_selesai}
        </div>
        <div className="flex items-center gap-1 text-sm text-gray-700">
          <Droplets size={13} className="text-water" />
          {item.volume} L
        </div>
      </div>
    </div>
  );
}

export default function JadwalPetani() {
  const navigate = useNavigate();
  const today = new Date().toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

  const selesai = jadwalHariIni.filter(j => j.status === 'selesai');
  const aktif   = jadwalHariIni.filter(j => j.status === 'aktif');
  const tunggu  = jadwalHariIni.filter(j => j.status === 'menunggu');

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      {/* Header */}
      <div className="bg-white border-b border-gray-100 px-4 pt-12 pb-4">
        <div className="flex items-center gap-3 mb-1">
          <button onClick={() => navigate('/petani')} className="p-1 -ml-1 text-gray-600">
            <ChevronLeft size={22} />
          </button>
          <h1 className="text-lg font-bold text-gray-900">Jadwal Distribusi Air</h1>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-500 ml-8">
          <CalendarDays size={14} />
          <span>{today}</span>
        </div>
      </div>

      {/* Summary strip */}
      <div className="px-4 py-3 bg-primary-700">
        <div className="flex justify-around text-white">
          <div className="text-center">
            <p className="text-xl font-bold">{selesai.length}</p>
            <p className="text-xs text-primary-200">Selesai</p>
          </div>
          <div className="w-px bg-primary-500" />
          <div className="text-center">
            <p className="text-xl font-bold">{aktif.length}</p>
            <p className="text-xs text-primary-200">Jalan</p>
          </div>
          <div className="w-px bg-primary-500" />
          <div className="text-center">
            <p className="text-xl font-bold">{tunggu.length}</p>
            <p className="text-xs text-primary-200">Menunggu</p>
          </div>
        </div>
      </div>

      <div className="px-4 py-4 space-y-3">
        {/* Aktif first */}
        {aktif.length > 0 && (
          <div>
            <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Sedang Berjalan</h2>
            {aktif.map(j => <JadwalItem key={j.id_jadwal} item={j} isMine={j.petak === currentUser.petak} />)}
          </div>
        )}

        {/* Menunggu */}
        {tunggu.length > 0 && (
          <div>
            <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Menunggu Giliran</h2>
            <div className="space-y-2">
              {tunggu.map(j => <JadwalItem key={j.id_jadwal} item={j} isMine={j.petak === currentUser.petak} />)}
            </div>
          </div>
        )}

        {/* Selesai */}
        {selesai.length > 0 && (
          <div>
            <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Sudah Selesai</h2>
            <div className="space-y-2">
              {selesai.map(j => <JadwalItem key={j.id_jadwal} item={j} isMine={j.petak === currentUser.petak} />)}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
