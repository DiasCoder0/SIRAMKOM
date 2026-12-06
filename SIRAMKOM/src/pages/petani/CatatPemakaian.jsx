import { useState } from 'react';
import { ChevronLeft, Droplets, FileText, CheckCircle2, WifiOff, Wifi, Clock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { currentUser, logPemakaian, antreanOffline } from '../../data/mockData';

const isOffline = false;

export default function CatatPemakaian() {
  const navigate = useNavigate();
  const [volume, setVolume]   = useState('');
  const [catatan, setCatatan] = useState('');
  const [saved, setSaved]     = useState(false);
  const [tab, setTab]         = useState('catat'); // catat | riwayat

  function handleSimpan() {
    if (!volume) return;
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
    setVolume('');
    setCatatan('');
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      {/* Header */}
      <div className="bg-white border-b border-gray-100 px-4 pt-12 pb-0">
        <div className="flex items-center gap-3 mb-3">
          <button onClick={() => navigate('/petani')} className="p-1 -ml-1 text-gray-600">
            <ChevronLeft size={22} />
          </button>
          <h1 className="text-lg font-bold text-gray-900">Catat Pemakaian Air</h1>
          <div className="ml-auto flex items-center gap-1 text-xs">
            {isOffline
              ? <><WifiOff size={12} className="text-orange-500" /><span className="text-orange-500 font-medium">Offline</span></>
              : <><Wifi size={12} className="text-green-500" /><span className="text-green-600 font-medium">Online</span></>
            }
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 pb-0">
          {['catat','riwayat'].map(t => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`flex-1 py-2.5 text-sm font-semibold border-b-2 transition-colors
                ${tab === t ? 'border-primary-600 text-primary-700' : 'border-transparent text-gray-400'}`}
            >
              {t === 'catat' ? 'Catat Sekarang' : 'Riwayat'}
            </button>
          ))}
        </div>
      </div>

      {tab === 'catat' ? (
        <div className="px-4 py-4 space-y-4">
          {/* Info petak */}
          <div className="card bg-primary-50 border-primary-100">
            <div className="flex items-center gap-3">
              <div className="bg-primary-100 p-2 rounded-xl">
                <Droplets size={20} className="text-primary-600" />
              </div>
              <div>
                <p className="font-semibold text-gray-800">Petak {currentUser.petak}</p>
                <p className="text-sm text-gray-500">{currentUser.luas} ha · {currentUser.nama}</p>
              </div>
            </div>
          </div>

          {/* Input volume */}
          <div className="card space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Volume Air Terpakai
              </label>
              <div className="relative">
                <input
                  type="number"
                  value={volume}
                  onChange={e => setVolume(e.target.value)}
                  placeholder="Masukkan volume..."
                  className="input-field pr-16 text-lg font-semibold"
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm font-medium">
                  Liter
                </span>
              </div>
              {/* Quick select buttons */}
              <div className="flex gap-2 mt-2">
                {[800, 900, 960, 1000].map(v => (
                  <button
                    key={v}
                    onClick={() => setVolume(String(v))}
                    className={`flex-1 py-2 text-xs font-semibold rounded-lg border transition-colors
                      ${volume === String(v)
                        ? 'bg-primary-100 border-primary-400 text-primary-700'
                        : 'bg-gray-50 border-gray-200 text-gray-600'}`}
                  >
                    {v}L
                  </button>
                ))}
              </div>
              <p className="text-xs text-gray-400 mt-1">Volume rencana: 960 liter</p>
            </div>

            {/* Catatan */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Catatan (opsional)
              </label>
              <textarea
                value={catatan}
                onChange={e => setCatatan(e.target.value)}
                placeholder="Contoh: tekanan air kurang, filter kotor..."
                rows={3}
                className="input-field resize-none"
              />
            </div>

            {/* Offline notice */}
            {isOffline && (
              <div className="flex items-start gap-2 bg-orange-50 border border-orange-200 rounded-xl p-3">
                <WifiOff size={16} className="text-orange-500 shrink-0 mt-0.5" />
                <p className="text-xs text-orange-700">
                  Tidak ada sinyal. Data akan tersimpan di perangkat dan dikirim otomatis saat sinyal kembali.
                </p>
              </div>
            )}

            {/* Save button */}
            {saved ? (
              <div className="btn-primary bg-green-600 cursor-default">
                <CheckCircle2 size={18} />
                {isOffline ? 'Tersimpan Offline!' : 'Berhasil Dicatat!'}
              </div>
            ) : (
              <button
                onClick={handleSimpan}
                disabled={!volume}
                className={`btn-primary ${!volume ? 'opacity-40 cursor-not-allowed' : ''}`}
              >
                <Droplets size={18} />
                {isOffline ? 'Simpan Offline' : 'Simpan & Kirim'}
              </button>
            )}
          </div>

          {/* Offline queue */}
          {antreanOffline.length > 0 && (
            <div className="card border-orange-200 bg-orange-50">
              <div className="flex items-center gap-2 mb-2">
                <Clock size={16} className="text-orange-500" />
                <p className="text-sm font-semibold text-orange-800">Antrean Offline ({antreanOffline.length})</p>
              </div>
              {antreanOffline.map(q => (
                <div key={q.id} className="text-xs text-orange-700 bg-white rounded-lg px-3 py-2 border border-orange-100">
                  <span className="font-medium">{q.tanggal}</span> · {q.volume_actual} liter
                  {q.catatan && <span className="text-orange-500"> · {q.catatan}</span>}
                </div>
              ))}
            </div>
          )}
        </div>
      ) : (
        /* Riwayat tab */
        <div className="px-4 py-4 space-y-3">
          <h2 className="text-sm text-gray-500 font-medium">Riwayat 7 hari terakhir</h2>
          {logPemakaian.map(log => (
            <div key={log.id} className="card flex items-center gap-3">
              <div className={`p-2 rounded-xl ${log.status_sinkron ? 'bg-green-100' : 'bg-orange-100'}`}>
                {log.status_sinkron
                  ? <CheckCircle2 size={18} className="text-green-600" />
                  : <WifiOff size={18} className="text-orange-500" />
                }
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold text-gray-800">{log.tanggal}</p>
                <p className="text-xs text-gray-500">
                  Terpakai: <span className="font-medium text-gray-700">{log.volume_actual} L</span>
                  &nbsp;·&nbsp;Rencana: {log.volume_rencana} L
                </p>
              </div>
              <div className="text-right">
                <span className={`text-xs font-medium ${
                  log.volume_actual > log.volume_rencana ? 'text-red-500' : 'text-green-600'
                }`}>
                  {log.volume_actual > log.volume_rencana
                    ? `+${log.volume_actual - log.volume_rencana}L`
                    : `-${log.volume_rencana - log.volume_actual}L`
                  }
                </span>
                <p className="text-xs text-gray-400">
                  {log.status_sinkron ? 'Tersinkron' : 'Offline'}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
