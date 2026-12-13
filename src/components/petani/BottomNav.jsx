import { useLocation, useNavigate } from 'react-router-dom';
import { Home, CalendarDays, PenLine, Bell, User } from 'lucide-react';

const items = [
  { path: '/petani',           label: 'Beranda',  Icon: Home },
  { path: '/petani/jadwal',    label: 'Jadwal',   Icon: CalendarDays },
  { path: '/petani/catat',     label: 'Catat',    Icon: PenLine },
  { path: '/petani/notif',     label: 'Notifikasi', Icon: Bell },
  { path: '/petani/profil',    label: 'Profil',   Icon: User },
];

export function BottomNav() {
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 shadow-lg z-50
                    flex items-center justify-around px-2 py-1 max-w-md mx-auto">
      {items.map(({ path, label, Icon }) => {
        const active = location.pathname === path || (path !== '/petani' && location.pathname.startsWith(path));
        return (
          <button
            key={path}
            onClick={() => navigate(path)}
            className={`nav-item ${active ? 'text-primary-600' : 'text-gray-400'}`}
          >
            <Icon size={22} strokeWidth={active ? 2.5 : 1.8} />
            <span>{label}</span>
          </button>
        );
      })}
    </nav>
  );
}
