import { WifiOff, RefreshCw } from 'lucide-react';

export function OfflineBanner({ queueCount = 0 }) {
  return (
    <div className="bg-orange-50 border-b border-orange-200 px-4 py-2 flex items-center justify-between gap-2">
      <div className="flex items-center gap-2 text-orange-700">
        <WifiOff size={14} />
        <span className="text-xs font-medium">Tidak ada sinyal — data disimpan lokal</span>
        {queueCount > 0 && (
          <span className="bg-orange-200 text-orange-800 text-xs px-2 py-0.5 rounded-full font-semibold">
            {queueCount} antrean
          </span>
        )}
      </div>
      <button className="text-orange-600 flex items-center gap-1 text-xs font-medium">
        <RefreshCw size={12} />
        Coba lagi
      </button>
    </div>
  );
}
