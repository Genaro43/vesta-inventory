import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Catalog from './pages/public/Catalog';
import ProductDetail from './pages/public/ProductDetail';

function App() {
  return (
    <BrowserRouter>
      {/* El Navbar lo sacamos de las rutas para que siempre se vea arriba en la parte pública */}
      <div className="min-h-screen bg-zinc-100 font-sans">
        
        {/* Usamos un pequeño truco para ocultar el Navbar en el admin */}
        <Routes>
          <Route path="/*" element={<Navbar />} />
          <Route path="/admin/*" element={null} />
        </Routes>

        <Routes>
          {/* RUTAS PÚBLICAS (COMPRADORES) */}
          <Route path="/" element={<Catalog />} />
          <Route path="/producto/:id" element={<ProductDetail />} /> {/* <-- Nueva ruta de detalle */}

          {/* RUTAS PRIVADAS (VENDEDORES) */}
          <Route path="/admin" element={
            <div className="min-h-screen bg-slate-900 text-white p-8">
              <h1 className="text-3xl font-bold text-yellow-400">Panel de Administración</h1>
            </div>
          } />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;