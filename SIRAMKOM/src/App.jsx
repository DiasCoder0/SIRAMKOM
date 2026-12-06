import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

// Layouts
import PetaniLayout from './layouts/PetaniLayout';
import DashboardLayout from './layouts/DashboardLayout';

// Pages
import LoginPage from './pages/LoginPage';

// Petani pages
import BerandaPetani from './pages/petani/BerandaPetani';
import JadwalPetani from './pages/petani/JadwalPetani';
import CatatPemakaian from './pages/petani/CatatPemakaian';
import NotifikasiPetani from './pages/petani/NotifikasiPetani';
import ProfilPetani from './pages/petani/ProfilPetani';

// Dashboard pages
import BerandaDashboard from './pages/dashboard/BerandaDashboard';
import SensorDashboard from './pages/dashboard/SensorDashboard';
import JadwalDashboard from './pages/dashboard/JadwalDashboard';
import PetakDashboard from './pages/dashboard/PetakDashboard';
import PerawatanDashboard from './pages/dashboard/PerawatanDashboard';
import AturanDashboard from './pages/dashboard/AturanDashboard';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Login */}
        <Route path="/" element={<LoginPage />} />

        {/* Petani App — mobile-first */}
        <Route path="/petani" element={<PetaniLayout />}>
          <Route index element={<BerandaPetani />} />
          <Route path="jadwal"  element={<JadwalPetani />} />
          <Route path="catat"   element={<CatatPemakaian />} />
          <Route path="notif"   element={<NotifikasiPetani />} />
          <Route path="profil"  element={<ProfilPetani />} />
        </Route>

        {/* Dashboard Komunal — pengurus */}
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<BerandaDashboard />} />
          <Route path="sensor"    element={<SensorDashboard />} />
          <Route path="jadwal"    element={<JadwalDashboard />} />
          <Route path="petak"     element={<PetakDashboard />} />
          <Route path="perawatan" element={<PerawatanDashboard />} />
          <Route path="aturan"    element={<AturanDashboard />} />
        </Route>

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
