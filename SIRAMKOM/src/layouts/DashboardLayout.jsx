import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { Sidebar } from '../components/dashboard/Sidebar';
import { Menu, X, LayoutDashboard, CalendarDays, Droplets, Wrench, Users, Settings } from 'lucide-react';
import { useState } from 'react';

const mobileNav = [
  { path: '/dashboard',           label: 'Beranda',   Icon: LayoutDashboard },
  { path: '/dashboard/sensor',    label: 'Sensor',    Icon: Droplets },
  { path: '/dashboard/jadwal',    label: 'Jadwal',    Icon: CalendarDays },
  { path: '/dashboard/petak',     label: 'Petak',     Icon: Users },
  { path: '/dashboard/perawatan', label: 'Rawat',     Icon: Wrench },
  { path: '/dashboard/aturan',    label: 'Aturan',    Icon: Settings },
];

export default function DashboardLayout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />

      {/* Mobile header */}
      <div className="md:hidden fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-100 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Droplets size={20} className="text-primary-600" />
          <span className="font-bold text-gray-900">SIRAMKOM</span>
        </div>
        <button onClick={() => setMenuOpen(!menuOpen)} className="p-1">
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden fixed inset-0 z-40 bg-black bg-opacity-40" onClick={() => setMenuOpen(false)}>
          <div className="absolute top-14 left-0 right-0 bg-white border-b border-gray-100 p-4 grid grid-cols-3 gap-3"
            onClick={e => e.stopPropagation()}>
            {mobileNav.map(({ path, label, Icon }) => {
              const active = location.pathname === path;
              return (
                <button
                  key={path}
                  onClick={() => { navigate(path); setMenuOpen(false); }}
                  className={`flex flex-col items-center gap-1 py-3 rounded-xl text-xs font-medium
                    ${active ? 'bg-primary-50 text-primary-700' : 'text-gray-500 hover:bg-gray-50'}`}
                >
                  <Icon size={20} />
                  {label}
                </button>
              );
            })}
          </div>
        </div>
      )}

      <main className="flex-1 overflow-auto md:pt-0 pt-14">
        <Outlet />
      </main>
    </div>
  );
}
