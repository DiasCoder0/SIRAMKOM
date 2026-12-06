import { Users, CheckCircle2, XCircle, Droplets, Search } from 'lucide-react';
import { useState } from 'react';
import { petakList } from '../../data/mockData';

export default function PetakDashboard() {
  const [search, setSearch] = useState('');

  const filtered = petakList.filter(p =>
    p.petak.toLowerCase().includes(search.toLowerCase()) ||
    p.pemilik.toLowerCase().includes(search.toLowerCase())
  );

  const lunas = petakList.filter(p => p.lunas).length;
  const totalVolume = petakList.reduce((s, p) => s + p.volume_musim, 0);

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Daftar Petak</h1>
        <p className="text-gray-500 text-sm">{petakList.length} petak terdaftar · musim Juli 2026</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        <div className="card text-center">
          <Users size={20} className="text-purple-500 mx-auto mb-1" />
          <p className="text-2xl font-bold">{petakList.length}</p>
          <p className="text-xs text-gray-500">Total Petak</p>
        </div>
        <div className="card text-center">
          <CheckCircle2 size={20} className="text-green-500 mx-auto mb-1" />
          <p className="text-2xl font-bold text-green-600">{lunas}</p>
          <p className="text-xs text-gray-500">Lunas Iuran</p>
        </div>
        <div className="card text-center">
          <Droplets size={20} className="text-water mx-auto mb-1" />
          <p className="text-2xl font-bold">{(totalVolume / 1000).toFixed(0)}</p>
          <p className="text-xs text-gray-500">Total m³/musim</p>
        </div>
      </div>

      {/* Search */}
      <div className="relative">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          placeholder="Cari petak atau pemilik..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="input-field pl-9"
        />
      </div>

      {/* Table */}
      <div className="card overflow-hidden p-0">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                {['Petak', 'Pemilik', 'Luas (ha)', 'Alokasi / Musim', 'Iuran', 'Status'].map(h => (
                  <th key={h} className="text-left text-xs text-gray-500 font-semibold px-4 py-3">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.map(p => (
                <tr key={p.petak} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3 font-bold text-gray-800">{p.petak}</td>
                  <td className="px-4 py-3 text-gray-700">{p.pemilik}</td>
                  <td className="px-4 py-3 text-gray-600">{p.luas}</td>
                  <td className="px-4 py-3 text-gray-600">{(p.volume_musim / 1000).toFixed(1)} m³</td>
                  <td className="px-4 py-3 text-gray-600">Rp {(p.iuran / 1000).toFixed(0)}rb</td>
                  <td className="px-4 py-3">
                    {p.lunas ? (
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-green-700 bg-green-100 px-2 py-0.5 rounded-full">
                        <CheckCircle2 size={12} />Lunas
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-red-600 bg-red-50 px-2 py-0.5 rounded-full">
                        <XCircle size={12} />Belum
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
