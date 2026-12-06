import { CalendarDays, Droplets, Clock, Plus } from 'lucide-react';
import { jadwalHariIni } from '../../data/mockData';
import { StatusBadge } from '../../components/shared/StatusBadge';
import { useState } from 'react';

export default function JadwalDashboard() {
  const [showForm, setShowForm] = useState(false);

  const totalVolume = jadwalHariIni.reduce((s, j) => s + j.volume, 0);
  const selesai = jadwalHariIni.filter(j => j.status === 'selesai').length;

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Jadwal Distribusi</h1>
          <p className="text-gray-500 text-sm">Senin, 7 Juli 2026</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-2 bg-primary-600 text-white text-sm font-semibold px-4 py-2.5 rounded-xl hover:bg-primary-700 transition-colors"
        >
          <Plus size={16} />
          Tambah Jadwal
        </button>
      </div>

      {/* Add form */}
      {showForm && (
        <div className="card border-primary-200 bg-primary-50 space-y-3">
          <h2 className="font-semibold text-gray-800">Tambah Jadwal Baru</h2>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-medium text-gray-600 block mb-1">Petak</label>
              <select className="input-field text-sm">
                <option>A-01</option><option>A-02</option><option>B-03</option>
                <option>B-04</option><option>C-05</option><option>C-06</option>
              </select>
            </div>
            <div>
              <label className="text-xs font-medium text-gray-600 block mb-1">Volume (Liter)</label>
              <input type="number" placeholder="960" className="input-field text-sm" />
            </div>
            <div>
              <label className="text-xs font-medium text-gray-600 block mb-1">Waktu Mulai</label>
              <input type="time" className="input-field text-sm" />
            </div>
            <div>
              <label className="text-xs font-medium text-gray-600 block mb-1">Waktu Selesai</label>
              <input type="time" className="input-field text-sm" />
            </div>
          </div>
          <div className="flex gap-2">
            <button className="btn-primary" onClick={() => setShowForm(false)}>Simpan</button>
            <button className="btn-secondary" onClick={() => setShowForm(false)}>Batal</button>
          </div>
        </div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        <div className="card text-center">
          <CalendarDays size={20} className="text-blue-500 mx-auto mb-1" />
          <p className="text-2xl font-bold">{jadwalHariIni.length}</p>
          <p className="text-xs text-gray-500">Total Jadwal</p>
        </div>
        <div className="card text-center">
          <Clock size={20} className="text-green-500 mx-auto mb-1" />
          <p className="text-2xl font-bold text-green-600">{selesai}</p>
          <p className="text-xs text-gray-500">Selesai</p>
        </div>
        <div className="card text-center">
          <Droplets size={20} className="text-water mx-auto mb-1" />
          <p className="text-2xl font-bold">{(totalVolume / 1000).toFixed(1)}</p>
          <p className="text-xs text-gray-500">m³ hari ini</p>
        </div>
      </div>

      {/* Timeline */}
      <div className="card">
        <h2 className="font-semibold text-gray-800 mb-4">Jadwal Hari Ini</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="border-b border-gray-100">
              <tr>
                {['#', 'Petak', 'Pemilik', 'Waktu Mulai', 'Waktu Selesai', 'Volume', 'Status'].map(h => (
                  <th key={h} className="text-left text-xs text-gray-500 font-semibold py-2 pr-4">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {jadwalHariIni.map((j, i) => (
                <tr key={j.id_jadwal} className="hover:bg-gray-50">
                  <td className="py-3 pr-4 text-gray-400 text-xs">{i + 1}</td>
                  <td className="py-3 pr-4 font-bold text-gray-800">{j.petak}</td>
                  <td className="py-3 pr-4 text-gray-600">{j.pemilik}</td>
                  <td className="py-3 pr-4 text-gray-600">{j.waktu_mulai}</td>
                  <td className="py-3 pr-4 text-gray-600">{j.waktu_selesai}</td>
                  <td className="py-3 pr-4 text-gray-600">{j.volume} L</td>
                  <td className="py-3"><StatusBadge status={j.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
