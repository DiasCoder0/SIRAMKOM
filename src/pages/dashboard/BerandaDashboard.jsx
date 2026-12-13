import {
  Droplets, Users, TrendingUp, Wifi, AlertTriangle, CalendarDays, Wrench
} from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line
} from 'recharts';
import { dashboardStats, distribusiMingguan, jadwalHariIni, reservoirStatus, rekomendasi } from '../../data/mockData';
import { WaterLevelGauge } from '../../components/shared/WaterLevelGauge';
import { StatusBadge } from '../../components/shared/StatusBadge';

function StatCard({ icon, label, value, sub, color = 'text-gray-800' }) {
  return (
    <div className="card flex items-center gap-4">
      <div className={`p-3 rounded-xl bg-gray-50`}>{icon}</div>
      <div>
        <p className="text-xs text-gray-500">{label}</p>
        <p className={`text-xl font-bold ${color}`}>{value}</p>
        {sub && <p className="text-xs text-gray-400">{sub}</p>}
      </div>
    </div>
  );
}

export default function BerandaDashboard() {
  const aktif    = jadwalHariIni.filter(j => j.status === 'aktif');
  const tunggu   = jadwalHariIni.filter(j => j.status === 'menunggu');
  const selesai  = jadwalHariIni.filter(j => j.status === 'selesai');

  return (
    <div className="p-6 space-y-6">
      {/* Title */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard Komunal</h1>
          <p className="text-gray-500 text-sm mt-0.5">Kelompok Tani Maju Jaya · Senin, 7 Juli 2026</p>
        </div>
        <div className="flex items-center gap-2 bg-green-50 border border-green-200 px-3 py-1.5 rounded-full">
          <Wifi size={14} className="text-green-500" />
          <span className="text-sm text-green-700 font-medium">Node Online</span>
          <span className="text-xs text-green-500">· {reservoirStatus.last_update}</span>
        </div>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard
          icon={<Droplets size={22} className="text-water" />}
          label="Total Air Hari Ini"
          value={`${(dashboardStats.total_air_hari_ini / 1000).toFixed(1)} m³`}
          sub="dari 12 petak"
        />
        <StatCard
          icon={<TrendingUp size={22} className="text-primary-600" />}
          label="Efisiensi Minggu Ini"
          value={`${dashboardStats.efisiensi_minggu}%`}
          sub="target ≥ 90%"
          color="text-primary-700"
        />
        <StatCard
          icon={<CalendarDays size={22} className="text-blue-500" />}
          label="Jadwal Hari Ini"
          value={`${selesai.length}/${jadwalHariIni.length}`}
          sub={`${aktif.length} aktif, ${tunggu.length} menunggu`}
        />
        <StatCard
          icon={<Users size={22} className="text-purple-500" />}
          label="Petak Aktif"
          value={dashboardStats.total_petak}
          sub="8 sudah lunas"
        />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Chart distribusi */}
        <div className="card xl:col-span-2">
          <h2 className="font-semibold text-gray-800 mb-4">Distribusi Air Mingguan (liter)</h2>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={distribusiMingguan} barSize={28}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
              <XAxis dataKey="hari" tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11 }} axisLine={false} tickLine={false} width={45} />
              <Tooltip
                contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}
                formatter={v => [`${v} L`, 'Volume']}
              />
              <Bar dataKey="volume" fill="#22c55e" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Reservoir */}
        <div className="card flex flex-col items-center justify-center gap-2">
          <h2 className="font-semibold text-gray-800 self-start">Status Reservoir</h2>
          <WaterLevelGauge level={reservoirStatus.level_air} size="lg" />
          <div className="w-full space-y-2 mt-2">
            <SensorRow label="Debit" value={`${reservoirStatus.debit} L/dtk`} />
            <SensorRow label="Turbiditas" value={`${reservoirStatus.turbiditas} NTU`} warn={reservoirStatus.turbiditas > 8} />
            <SensorRow label="Status" value={<StatusBadge status={reservoirStatus.status} />} />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Jadwal hari ini */}
        <div className="card">
          <h2 className="font-semibold text-gray-800 mb-3">Jadwal Hari Ini</h2>
          <div className="space-y-2">
            {jadwalHariIni.slice(0, 5).map(j => (
              <div key={j.id_jadwal} className="flex items-center gap-3 py-1.5 border-b border-gray-50">
                <span className={`w-2 h-2 rounded-full shrink-0 ${
                  j.status === 'aktif' ? 'bg-blue-500 pulse-dot' :
                  j.status === 'selesai' ? 'bg-gray-300' : 'bg-orange-400'
                }`} />
                <span className="font-semibold text-sm text-gray-700 w-12">{j.petak}</span>
                <span className="text-xs text-gray-500 flex-1">{j.pemilik}</span>
                <span className="text-xs text-gray-600">{j.waktu_mulai}–{j.waktu_selesai}</span>
                <StatusBadge status={j.status} />
              </div>
            ))}
            {jadwalHariIni.length > 5 && (
              <p className="text-xs text-gray-400 text-center pt-1">
                +{jadwalHariIni.length - 5} petak lainnya
              </p>
            )}
          </div>
        </div>

        {/* Rekomendasi */}
        <div className="card">
          <h2 className="font-semibold text-gray-800 mb-3">Rekomendasi Sistem</h2>
          <div className="space-y-3">
            {rekomendasi.map(r => (
              <div key={r.id} className={`border rounded-xl p-3 flex gap-2 ${
                r.tipe === 'perawatan' ? 'bg-yellow-50 border-yellow-200' : 'bg-primary-50 border-primary-200'
              }`}>
                {r.tipe === 'perawatan'
                  ? <AlertTriangle size={18} className="text-yellow-500 shrink-0 mt-0.5" />
                  : <Wrench size={18} className="text-primary-500 shrink-0 mt-0.5" />
                }
                <div>
                  <p className="text-sm font-semibold text-gray-800">{r.judul}</p>
                  <p className="text-xs text-gray-600 mt-0.5">{r.pesan}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function SensorRow({ label, value, warn }) {
  return (
    <div className="flex justify-between items-center text-sm border-b border-gray-50 pb-1.5">
      <span className="text-gray-500">{label}</span>
      <span className={`font-semibold ${warn ? 'text-yellow-600' : 'text-gray-800'}`}>
        {warn && <AlertTriangle size={12} className="inline mr-1" />}{value}
      </span>
    </div>
  );
}
