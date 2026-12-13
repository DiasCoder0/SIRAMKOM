import { Outlet } from 'react-router-dom';
import { BottomNav } from '../components/petani/BottomNav';

export default function PetaniLayout() {
  return (
    <div className="max-w-md mx-auto relative min-h-screen bg-gray-50 shadow-xl">
      <Outlet />
      <BottomNav />
    </div>
  );
}
