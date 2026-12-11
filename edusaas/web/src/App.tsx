import { Navigate, Route, Routes } from 'react-router-dom';
import Home from './pages/public/Home';
import Signup from './pages/public/Signup';
import Login from './pages/public/Login';
import Orgs from './pages/public/Orgs';
import TenantLayout from './pages/tenant/TenantLayout';
import Overview from './pages/tenant/Overview';
import Branches from './pages/tenant/Branches';
import Audit from './pages/tenant/Audit';
import SupportAccess from './pages/tenant/SupportAccess';
import ConsoleLogin from './pages/console/ConsoleLogin';
import ConsoleLayout from './pages/console/ConsoleLayout';
import Tenants from './pages/console/Tenants';
import TenantDetail from './pages/console/TenantDetail';
import Impersonations from './pages/console/Impersonations';
import Pricing from './pages/console/Pricing';
import Flags from './pages/console/Flags';
import AuditLog from './pages/console/AuditLog';

// In production the tenant app is served on <subdomain>.edusaas.app and the console on its own host;
// locally both live under one dev server: /t/<subdomain>/… and /console/….
export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/login" element={<Login />} />
      <Route path="/orgs" element={<Orgs />} />
      <Route path="/t/:sub" element={<TenantLayout />}>
        <Route index element={<Overview />} />
        <Route path="branches" element={<Branches />} />
        <Route path="audit" element={<Audit />} />
        <Route path="support-access" element={<SupportAccess />} />
      </Route>
      <Route path="/console/login" element={<ConsoleLogin />} />
      <Route path="/console" element={<ConsoleLayout />}>
        <Route index element={<Tenants />} />
        <Route path="tenants/:id" element={<TenantDetail />} />
        <Route path="impersonations" element={<Impersonations />} />
        <Route path="pricing" element={<Pricing />} />
        <Route path="flags" element={<Flags />} />
        <Route path="audit" element={<AuditLog />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
