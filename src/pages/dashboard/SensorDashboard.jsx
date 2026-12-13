import { Droplets, Gauge, Waves, Wifi, RefreshCw } from 'lucide-react';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts';
import { reservoirStatus, sensorHistory } from '../../data/mockData';
import { StatusBadge } from '../../components/shared/StatusBadge';
import { WaterLevelGauge } from '../../components/shared/WaterLevelGauge';

function SensorCard({ icon, label, value, unit, status, gauge }) {
  return (
    <div className="card flex items-center gap-4">
      <div className="bg-blue-50 p-3 rounded-xl shrink-0">{icon}</div>
      <div className="flex-1">
        <p className="text-xs text-gray-500">{label}</p>
        <p className="text-2xl font-bold text-gray-900">
          {gauge ?? value}
          {!gauge && <span className="text-sm font-normal text-gray-400 ml-1">{unit}</span>}
        </p>
      </div>
      {status && <StatusBadge status={status} />}
    </div>
  );
}

export default function SensorDashboard() {
  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Data Sensor</h1>
          <p className="text-gray-500 text-sm">Node titik kritis · Update periodik 15 menit</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-gray-400">Terakhir: {reservoirStatus.last_update}</span>
          <button className="p-2 rounded-xl bg-gray-100 hover:bg-gray-200 transition-colors">
            <RefreshCw size={16} className="text-gray-600" />
          </button>
        </div>
      </div>

      {/* Live readings */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="card flex flex-col items-center py-6">
          <p className="text-sm text-gray-500 mb-2">Level Reservoir</p>
          <WaterLevelGauge level={reservoirStatus.level_air} size="lg" />
          <StatusBadge status={reservoirStatus.status} />
        </div>
        <SensorCard
          icon={<Gauge size={22} className="text-blue-500" />}
          label="Debit Aliran"
          value={reservoirStatus.debit}
          unit="L/dtk"
          status="normal"
        />
        <SensorCard
          icon={<Waves size={22} className="text-purple-500" />}
          label="Turbiditas Air"
          value={reservoirStatus.turbiditas}
          unit="NTU"
          status="warning"
        />
      </div>

      {/* Chart */}
      <div className="card">
        <h2 className="font-semibold text-gray-800 mb-4">Riwayat Sensor – 4 Jam Terakhir</h2>
        <ResponsiveContainer width="100%" height={260}>
          <LineChart data={sensorHistory} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
            <XAxis dataKey="waktu" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }} />
            <Legend wrapperStyle={{ fontSize: 12 }} />
            <Line type="monotone" dataKey="level_air" stroke="#22c55e" strokeWidth={2} dot={false} name="Level Air (%)" />
            <Line type="monotone" dataKey="debit"     stroke="#0ea5e9" strokeWidth={2} dot={false} name="Debit (L/dtk)" />
            <Line type="monotone" dataKey="turbiditas" stroke="#a855f7" strokeWidth={2} dot={false} name="Turbiditas (NTU)" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Node status table */}
      <div className="card">
        <h2 className="font-semibold text-gray-800 mb-3">Status Node Sensor</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="text-left text-xs text-gray-500 font-medium py-2 pr-4">Node</th>
                <th className="text-left text-xs text-gray-500 font-medium py-2 pr-4">Lokasi</th>
                <th className="text-left text-xs text-gray-500 font-medium py-2 pr-4">Sensor</th>
                <th className="text-left text-xs text-gray-500 font-medium py-2 pr-4">Baterai</th>
                <th className="text-left text-xs text-gray-500 font-medium py-2">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {[
                { id: 'N-01', lokasi: 'Reservoir Utama', sensor: 'Ultrasonik + LoRa', baterai: 87, status: 'online' },
                { id: 'N-02', lokasi: 'Pipa Utama',      sensor: 'Flow Meter + LoRa', baterai: 73, status: 'online' },
                { id: 'N-03', lokasi: 'Filter Outlet',   sensor: 'Turbiditas + LoRa', baterai: 61, status: 'online' },
              ].map(n => (
                <tr key={n.id}>
                  <td className="py-3 pr-4 font-semibold text-gray-800">{n.id}</td>
                  <td className="py-3 pr-4 text-gray-600">{n.lokasi}</td>
                  <td className="py-3 pr-4 text-gray-600">{n.sensor}</td>
                  <td className="py-3 pr-4">
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-2 rounded-full bg-gray-100">
                        <div
                          className={`h-full rounded-full ${n.baterai > 60 ? 'bg-green-500' : n.baterai > 30 ? 'bg-yellow-500' : 'bg-red-500'}`}
                          style={{ width: `${n.baterai}%` }}
                        />
                      </div>
                      <span className="text-xs text-gray-500">{n.baterai}%</span>
                    </div>
                  </td>
                  <td className="py-3"><StatusBadge status={n.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
