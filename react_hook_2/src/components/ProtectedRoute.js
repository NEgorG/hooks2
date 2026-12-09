import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../AuthContext.js';

export default function ProtectedRoute() {
  const { user, loading } = useAuth();

  if (loading) return <p className="status">Проверяем авторизацию...</p>;
  if (!user) return <Navigate to="/login" replace />;

  return <Outlet />;
}