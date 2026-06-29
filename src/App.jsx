import { BrowserRouter, Routes, Route } from 'react-router-dom';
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
    <BrowserRouter>
      {/* El Navbar lo sacamos de las rutas para que siempre se vea arriba en la parte pública */}
      <div className="min-h-screen bg-zinc-100 font-sans">
        
        <Routes>
          <Route path="/*" element={<Navbar />} />
          <Route path="/admin/*" element={null} />
        </Routes>

        <Routes>
          {/* RUTAS PÚBLICAS (COMPRADORES) */}
          <Route path="/" element={<Catalog />} />
          <Route path="/producto/:id" element={<ProductDetail />} />

          {/* RUTAS PRIVADAS (VENDEDORES) */}
          <Route path="/admin" element={<AdminLayout />}>
            {/* El index significa que es la ruta por defecto al entrar a /admin */}
            <Route index element={<Dashboard />} />
            
            {/* Aquí agregaremos después las rutas de productos, categorias, etc. */}
            <Route path="productos" element={<ProductsManage />} />
            <Route path="categorias" element={<CategoriesManage />} />
            <Route path="etiquetas" element={<PrintLabels />} />
          </Route>
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;