import { useLocation, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, CalendarDays, Droplets, Wrench,
  Users, Settings, LogOut, Wifi
} from 'lucide-react';
import { reservoirStatus } from '../../data/mockData';

const navItems = [
  { path: '/dashboard',           label: 'Beranda',    Icon: LayoutDashboard },
  { path: '/dashboard/sensor',    label: 'Sensor',     Icon: Droplets },
  { path: '/dashboard/jadwal',    label: 'Jadwal',     Icon: CalendarDays },
  { path: '/dashboard/petak',     label: 'Petak',      Icon: Users },
  { path: '/dashboard/perawatan', label: 'Perawatan',  Icon: Wrench },
  { path: '/dashboard/aturan',    label: 'Aturan',     Icon: Settings },
];

export function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <aside className="hidden md:flex flex-col w-56 min-h-screen bg-gray-900 text-white shrink-0">
      {/* Logo */}
      <div className="px-5 py-6 border-b border-gray-800">
        <div className="flex items-center gap-2">
          <div className="bg-primary-500 p-1.5 rounded-lg">
            <Droplets size={18} className="text-white" />
          </div>
          <div>
            <p className="font-bold text-sm leading-tight">SIRAMKOM</p>
            <p className="text-gray-500 text-xs">Dashboard Komunal</p>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        {navItems.map(({ path, label, Icon }) => {
          const active = location.pathname === path || (path !== '/dashboard' && location.pathname.startsWith(path));
          return (
            <button
              key={path}
              onClick={() => navigate(path)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors
                ${active ? 'bg-primary-600 text-white' : 'text-gray-400 hover:bg-gray-800 hover:text-white'}`}
            >
              <Icon size={18} strokeWidth={active ? 2.5 : 1.8} />
              {label}
            </button>
          );
        })}
      </nav>

      {/* Node status */}
      <div className="px-4 py-3 border-t border-gray-800">
        <div className="flex items-center gap-2 text-xs">
          <Wifi size={12} className={reservoirStatus.online ? 'text-green-400' : 'text-red-400'} />
          <span className={reservoirStatus.online ? 'text-green-400' : 'text-red-400'}>
            Node {reservoirStatus.online ? 'Online' : 'Offline'}
          </span>
          <span className="text-gray-600 ml-auto">{reservoirStatus.last_update}</span>
        </div>
      </div>

      {/* Logout */}
      <div className="px-3 pb-4">
        <button
          onClick={() => navigate('/')}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-gray-500 hover:text-red-400 hover:bg-gray-800 transition-colors"
        >
          <LogOut size={18} />
          Keluar
        </button>
      </div>
    </aside>
  );
}
