import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Products from './pages/Products';
import Orders from './pages/Orders';
import Tickets from './pages/Tickets';

const Guard = ({ children }) => 
  localStorage.getItem('admin_token') ? children : <Navigate to="/login" replace />;

export default function App() {
  return (
    <Routes>
      {/* Note: No leading /admin/ here, BrowserRouter handles the basename */}
      <Route path="/login" element={<Login />} />
      <Route path="/" element={<Guard><Layout /></Guard>}>
        <Route index element={<Dashboard />} />
        <Route path="products" element={<Products />} />
        <Route path="orders" element={<Orders />} />
        <Route path="tickets" element={<Tickets />} />
      </Route>
    </Routes>
  );
}