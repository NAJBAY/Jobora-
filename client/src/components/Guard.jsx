import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../auth.jsx';

export default function Guard({ children }) {
  const { user, loading } = useAuth();
  const loc = useLocation();

  if (loading) {
    return <div className="container ph">Checking your session...</div>;
  }

  return user
    ? children
    : <Navigate to="/login" state={{ from: loc.pathname }} replace />;
}