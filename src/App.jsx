import { BrowserRouter, Routes, Route } from 'react-router-dom';

// --- Importaciones de Autenticación ---
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './pages/Login';

import Navbar from './components/Navbar';
import Catalog from './pages/public/Catalog';
import ProductDetail from './pages/public/ProductDetail';

// --- Importaciones del Admin ---
import AdminLayout from './layouts/AdminLayout';
import Dashboard from './pages/admin/Dashboard';
import CategoriesManage from './pages/admin/CategoriesManage';
import ProductsManage from './pages/admin/ProductsManage';
import PrintLabels from './pages/admin/PrintLabels';
import SalesHistory from './pages/admin/SalesHistory'; // ✅ Importado correctamente

function App() {
  return (
    // 1. Envolvemos toda la aplicación en el AuthProvider para que detecte la sesión
    <AuthProvider>
      <BrowserRouter>
        <div className="min-h-screen bg-zinc-100 font-sans">

          {/* Mostrar el Navbar solo en la parte pública */}
          <Routes>
            <Route path="/*" element={<Navbar />} />
            <Route path="/admin/*" element={null} />
            <Route path="/login" element={null} />
          </Routes>

          <Routes>
            {/* ================= RUTAS PÚBLICAS ================= */}
            <Route path="/" element={<Catalog />} />
            <Route path="/producto/:id" element={<ProductDetail />} />
            <Route path="/login" element={<Login />} />

            {/* ================= RUTAS PRIVADAS ================= */}
            <Route element={<ProtectedRoute />}>

              {/* Todo lo que esté dentro de AdminLayout mantendrá el menú de administrador */}
              <Route path="/admin" element={<AdminLayout />}>
                <Route index element={<Dashboard />} />
                <Route path="productos" element={<ProductsManage />} />
                <Route path="categorias" element={<CategoriesManage />} />
                <Route path="etiquetas" element={<PrintLabels />} />

                {/* ✅ SOLUCIÓN: La ruta de ventas va aquí, protegida y con el diseño del Admin */}
                <Route path="ventas" element={<SalesHistory />} />
              </Route>

            </Route>
          </Routes>

        </div>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;