export function StatusBadge({ status }) {
  const map = {
    normal:    'bg-green-100 text-green-700',
    warning:   'bg-yellow-100 text-yellow-700',
    critical:  'bg-red-100 text-red-700',
    selesai:   'bg-gray-100 text-gray-500',
    aktif:     'bg-blue-100 text-blue-700',
    menunggu:  'bg-orange-50 text-orange-600',
    online:    'bg-green-100 text-green-700',
    offline:   'bg-red-100 text-red-600',
    lunas:     'bg-green-100 text-green-700',
    belum:     'bg-red-50 text-red-600',
  };

  const label = {
    normal:   'Normal',
    warning:  'Peringatan',
    critical: 'Kritis',
    selesai:  'Selesai',
    aktif:    'Sedang Jalan',
    menunggu: 'Menunggu',
    online:   'Online',
    offline:  'Offline',
    lunas:    'Lunas',
    belum:    'Belum Lunas',
  };

  return (
    <span className={`status-badge ${map[status] ?? 'bg-gray-100 text-gray-600'}`}>
      {status === 'aktif' && (
        <span className="w-1.5 h-1.5 rounded-full bg-blue-500 pulse-dot inline-block" />
      )}
      {status === 'online' && (
        <span className="w-1.5 h-1.5 rounded-full bg-green-500 pulse-dot inline-block" />
      )}
      {label[status] ?? status}
    </span>
  );
}
