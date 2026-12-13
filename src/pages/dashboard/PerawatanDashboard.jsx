import { Wrench, AlertTriangle, CheckCircle2, Clock, Plus } from 'lucide-react';
import { useState } from 'react';
import { logPerawatan } from '../../data/mockData';

const statusStyle = {
  selesai:  { bg: 'bg-green-50',  border: 'border-green-200',  icon: <CheckCircle2 size={18} className="text-green-500" /> },
  menunggu: { bg: 'bg-yellow-50', border: 'border-yellow-200', icon: <AlertTriangle size={18} className="text-yellow-500" /> },
};

export default function PerawatanDashboard() {
  const [showForm, setShowForm] = useState(false);

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Log Perawatan</h1>
          <p className="text-gray-500 text-sm">Pompa, filter, dan sensor</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-2 bg-primary-600 text-white text-sm font-semibold px-4 py-2.5 rounded-xl hover:bg-primary-700 transition-colors"
        >
          <Plus size={16} />
          Tambah Log
        </button>
      </div>

      {/* Add form */}
      {showForm && (
        <div className="card border-primary-200 bg-primary-50 space-y-3">
          <h2 className="font-semibold text-gray-800">Tambah Catatan Perawatan</h2>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs text-gray-600 font-medium block mb-1">Komponen</label>
              <select className="input-field text-sm">
                <option>Filter Pipa Utama</option>
                <option>Sensor Level Air</option>
                <option>Pompa Utama</option>
                <option>Node Sensor N-01</option>
                <option>Node Sensor N-02</option>
                <option>Node Sensor N-03</option>
              </select>
            </div>
            <div>
              <label className="text-xs text-gray-600 font-medium block mb-1">Aksi</label>
              <input type="text" placeholder="Contoh: dibersihkan, dikalibrasi..." className="input-field text-sm" />
            </div>
            <div>
              <label className="text-xs text-gray-600 font-medium block mb-1">Teknisi</label>
              <input type="text" placeholder="Nama teknisi..." className="input-field text-sm" />
            </div>
            <div>
              <label className="text-xs text-gray-600 font-medium block mb-1">Tanggal</label>
              <input type="date" className="input-field text-sm" defaultValue="2026-07-07" />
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
          <Wrench size={20} className="text-gray-500 mx-auto mb-1" />
          <p className="text-2xl font-bold">{logPerawatan.length}</p>
          <p className="text-xs text-gray-500">Total Log</p>
        </div>
        <div className="card text-center">
          <CheckCircle2 size={20} className="text-green-500 mx-auto mb-1" />
          <p className="text-2xl font-bold text-green-600">
            {logPerawatan.filter(l => l.status === 'selesai').length}
          </p>
          <p className="text-xs text-gray-500">Selesai</p>
        </div>
        <div className="card text-center">
          <Clock size={20} className="text-yellow-500 mx-auto mb-1" />
          <p className="text-2xl font-bold text-yellow-600">
            {logPerawatan.filter(l => l.status === 'menunggu').length}
          </p>
          <p className="text-xs text-gray-500">Menunggu</p>
        </div>
      </div>

      {/* Log list */}
      <div className="space-y-3">
        {logPerawatan.map(log => {
          const s = statusStyle[log.status];
          return (
            <div key={log.id} className={`card border flex items-start gap-3 ${s.bg} ${s.border}`}>
              <div className="shrink-0 mt-0.5">{s.icon}</div>
              <div className="flex-1">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-semibold text-gray-800">{log.komponen}</p>
                  <span className="text-xs text-gray-400">{log.tanggal}</span>
                </div>
                <p className="text-sm text-gray-600 mt-0.5">{log.aksi}</p>
                <p className="text-xs text-gray-400 mt-1">Teknisi: {log.teknisi}</p>
              </div>
              <span className={`text-xs font-medium px-2 py-1 rounded-full shrink-0 ${
                log.status === 'selesai' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
              }`}>
                {log.status === 'selesai' ? 'Selesai' : 'Menunggu'}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
