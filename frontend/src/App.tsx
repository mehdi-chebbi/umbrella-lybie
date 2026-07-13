import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Home from './pages/Home';
import About from './pages/About';
import Partners from './pages/Partners';
import Geoportail from './pages/Geoportail';
import LdnInLibya from './pages/LdnInLibya';
import Dashboard from './pages/Dashboard';
import SuccessStories from './pages/SuccessStories';
import Resources from './pages/Resources';
import Apercu from './pages/Apercu';
import AdminLogin from './pages/admin/Login';
import AdminLayout from './pages/admin/Layout';
import AdminDashboard from './pages/admin/Dashboard';
import AdminUsers from './pages/admin/Users';
import AdminLayers from './pages/admin/Layers';
import AdminClips from './pages/admin/Clips';
import AdminStats from './pages/admin/Stats';
import ProtectedRoute from './components/ProtectedRoute';
import ChatAgent from './components/ChatAgent';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function App() {
  return (
    <>
    <ScrollToTop />
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/a-propos" element={<About />} />
      <Route path="/partenaires" element={<Partners />} />
      <Route path="/aperçu" element={<Apercu />} />
      <Route path="/geoportail" element={<Geoportail />} />
      <Route path="/ldn-in-libya" element={<LdnInLibya />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/success-stories" element={<SuccessStories />} />
      <Route path="/resources" element={<Resources />} />
      <Route path="/admin/connexion" element={<AdminLogin />} />
      <Route
        path="/admin"
        element={
          <ProtectedRoute>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="/admin" replace />} />
        <Route path="" element={<AdminDashboard />} />
        <Route path="utilisateurs" element={<AdminUsers />} />
        <Route path="couches" element={<AdminLayers />} />
        <Route path="decoupages" element={<AdminClips />} />
        <Route path="statistiques" element={<AdminStats />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
    <ChatAgentHidden />
    </>
  );
}

function ChatAgentHidden() {
  const { pathname } = useLocation();
  if (pathname === '/geoportail') return null;
  return <ChatAgent />;
}

export default App;
