import { BrowserRouter, Routes, Route } from 'react-router-dom';

// --- NUEVO: Importaciones de Autenticación ---
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './pages/Login'; // Ajusta la ruta si lo guardaste en otro lado

import Navbar from './components/Navbar';
import Catalog from './pages/public/Catalog';
import ProductDetail from './pages/public/ProductDetail';

// Importaciones del Admin
import AdminLayout from './layouts/AdminLayout';
import Dashboard from './pages/admin/Dashboard';
import CategoriesManage from './pages/admin/CategoriesManage';
import ProductsManage from './pages/admin/ProductsManage';
import PrintLabels from './pages/admin/PrintLabels';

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
            {/* Opcional: Ocultamos el Navbar también en la pantalla de Login */}
            <Route path="/login" element={null} />
          </Routes>

          <Routes>
            {/* ================= RUTAS PÚBLICAS ================= */}
            <Route path="/" element={<Catalog />} />
            <Route path="/producto/:id" element={<ProductDetail />} />

            {/* 2. Agregamos la ruta del Login que conectamos desde el Catálogo */}
            <Route path="/login" element={<Login />} />

            {/* ================= RUTAS PRIVADAS ================= */}
            {/* 3. Envolvemos el bloque Admin con ProtectedRoute */}
            <Route element={<ProtectedRoute />}>

              {/* Todo lo que esté dentro de ProtectedRoute requiere inicio de sesión */}
              <Route path="/admin" element={<AdminLayout />}>
                <Route index element={<Dashboard />} />
                <Route path="productos" element={<ProductsManage />} />
                <Route path="categorias" element={<CategoriesManage />} />
                <Route path="etiquetas" element={<PrintLabels />} />
              </Route>

            </Route>

          </Routes>
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;