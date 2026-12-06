import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Droplets, User, Lock, Eye, EyeOff } from 'lucide-react';

export default function LoginPage() {
  const navigate = useNavigate();
  const [role, setRole]         = useState('petani');
  const [showPass, setShowPass] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-700 via-primary-600 to-primary-800 flex items-center justify-center p-4">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-20 -left-20 w-72 h-72 rounded-full bg-primary-500 opacity-20" />
        <div className="absolute -bottom-10 -right-10 w-96 h-96 rounded-full bg-primary-900 opacity-30" />
      </div>

      <div className="relative w-full max-w-sm">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center bg-white bg-opacity-20 p-4 rounded-2xl mb-4">
            <Droplets size={36} className="text-white" />
          </div>
          <h1 className="text-3xl font-black text-white tracking-tight">SIRAMKOM</h1>
          <p className="text-primary-200 text-sm mt-1">Sistem Irigasi Komunal Hemat Daya</p>
        </div>

        {/* Card */}
        <div className="bg-white rounded-3xl shadow-2xl p-6 space-y-5">
          <h2 className="text-xl font-bold text-gray-900 text-center">Masuk</h2>

          {/* Role selector */}
          <div className="grid grid-cols-2 gap-2 p-1 bg-gray-100 rounded-xl">
            <button
              onClick={() => setRole('petani')}
              className={`py-2.5 text-sm font-semibold rounded-lg transition-all
                ${role === 'petani' ? 'bg-white shadow text-primary-700' : 'text-gray-500'}`}
            >
              Petani
            </button>
            <button
              onClick={() => setRole('pengurus')}
              className={`py-2.5 text-sm font-semibold rounded-lg transition-all
                ${role === 'pengurus' ? 'bg-white shadow text-primary-700' : 'text-gray-500'}`}
            >
              Pengurus
            </button>
          </div>

          {/* Username */}
          <div>
            <label className="text-sm font-semibold text-gray-700 block mb-2">
              {role === 'petani' ? 'Nomor Petak / Nama' : 'Username Pengurus'}
            </label>
            <div className="relative">
              <User size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder={role === 'petani' ? 'Contoh: B-04 / Pak Budi' : 'admin'}
                defaultValue={role === 'petani' ? 'Pak Budi / B-04' : 'pengurus'}
                className="input-field pl-9"
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="text-sm font-semibold text-gray-700 block mb-2">Kata Sandi</label>
            <div className="relative">
              <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type={showPass ? 'text' : 'password'}
                placeholder="••••••••"
                defaultValue="siramkom123"
                className="input-field pl-9 pr-10"
              />
              <button
                type="button"
                onClick={() => setShowPass(!showPass)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
              >
                {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          {/* Login button */}
          <button
            onClick={() => navigate(role === 'petani' ? '/petani' : '/dashboard')}
            className="btn-primary text-base py-3.5"
          >
            Masuk sebagai {role === 'petani' ? 'Petani' : 'Pengurus'}
          </button>

          <p className="text-center text-xs text-gray-400">
            Lupa kata sandi? Hubungi pengurus kelompok.
          </p>
        </div>

        {/* Demo hint */}
        <div className="mt-4 text-center">
          <p className="text-primary-200 text-xs">Prototipe UI · Data simulasi</p>
        </div>
      </div>
    </div>
  );
}
