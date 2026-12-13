import { ChevronLeft, User, Droplets, MapPin, Award, LogOut, ChevronRight, Moon, Bell, Shield } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { currentUser, logPemakaian } from '../../data/mockData';

const totalPakai = logPemakaian.reduce((s, l) => s + l.volume_actual, 0);

export default function ProfilPetani() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      <div className="bg-white border-b border-gray-100 px-4 pt-12 pb-4">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate('/petani')} className="p-1 -ml-1 text-gray-600">
            <ChevronLeft size={22} />
          </button>
          <h1 className="text-lg font-bold text-gray-900">Profil</h1>
        </div>
      </div>

      <div className="px-4 py-4 space-y-4">
        {/* Avatar card */}
        <div className="card flex items-center gap-4">
          <div className="bg-primary-100 p-4 rounded-2xl">
            <User size={32} className="text-primary-600" />
          </div>
          <div>
            <p className="font-bold text-gray-900 text-lg">{currentUser.nama}</p>
            <p className="text-sm text-gray-500">Petani · Kelompok Tani Maju Jaya</p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3">
          <div className="card text-center">
            <MapPin size={18} className="text-blue-500 mx-auto mb-1" />
            <p className="font-bold text-lg text-gray-800">{currentUser.petak}</p>
            <p className="text-xs text-gray-500">Petak</p>
          </div>
          <div className="card text-center">
            <Droplets size={18} className="text-water mx-auto mb-1" />
            <p className="font-bold text-lg text-gray-800">{(totalPakai / 1000).toFixed(1)}m³</p>
            <p className="text-xs text-gray-500">Total Pakai</p>
          </div>
          <div className="card text-center">
            <Award size={18} className="text-yellow-500 mx-auto mb-1" />
            <p className="font-bold text-lg text-gray-800">94%</p>
            <p className="text-xs text-gray-500">Efisiensi</p>
          </div>
        </div>

        {/* Info petak */}
        <div className="card space-y-3">
          <h2 className="font-semibold text-gray-800">Informasi Petak</h2>
          <Row label="Nomor Petak" value={currentUser.petak} />
          <Row label="Luas Lahan" value={`${currentUser.luas} hektar`} />
          <Row label="Alokasi Air / Giliran" value="960 liter" />
          <Row label="Iuran Musim Ini" value="Rp 120.000" />
          <Row label="Status Iuran" value={<span className="text-red-500 font-semibold">Belum Lunas</span>} />
        </div>

        {/* Settings */}
        <div className="card space-y-1">
          <h2 className="font-semibold text-gray-800 mb-2">Pengaturan</h2>
          <SettingRow icon={<Bell size={18} />} label="Notifikasi" />
          <SettingRow icon={<Moon size={18} />} label="Tema Gelap" />
          <SettingRow icon={<Shield size={18} />} label="Privasi Data" />
        </div>

        {/* Logout */}
        <button
          onClick={() => navigate('/')}
          className="btn-secondary text-red-500 border border-red-100 bg-red-50"
        >
          <LogOut size={18} />
          Keluar
        </button>
      </div>
    </div>
  );
}

function Row({ label, value }) {
  return (
    <div className="flex justify-between items-center py-1 border-b border-gray-50">
      <span className="text-sm text-gray-500">{label}</span>
      <span className="text-sm font-medium text-gray-800">{value}</span>
    </div>
  );
}

function SettingRow({ icon, label }) {
  return (
    <button className="flex items-center justify-between w-full py-2.5 text-sm text-gray-700">
      <div className="flex items-center gap-3 text-gray-600">
        {icon}
        {label}
      </div>
      <ChevronRight size={16} className="text-gray-400" />
    </button>
  );
}
