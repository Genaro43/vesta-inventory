import { Link, Outlet, useLocation } from 'react-router-dom';
import { LayoutDashboard, Package, Tags, Printer, LogOut } from 'lucide-react';

export default function AdminLayout() {
  const location = useLocation();

  // Función para saber si un enlace está activo y pintarlo de verde
  const isActive = (path) => location.pathname === path;

  return (
    <div className="flex h-screen bg-zinc-100 font-sans overflow-hidden">
      
      {/* BARRA LATERAL (SIDEBAR) */}
      <aside className="w-64 bg-zinc-900 text-zinc-300 flex flex-col shadow-xl z-10">
        <div className="p-6 border-b border-zinc-800">
          <h1 className="text-2xl font-bold text-white tracking-wide">Vesta <span className="text-emerald-500">Admin</span></h1>
          <p className="text-xs text-zinc-500 mt-1">Panel de Vendedores</p>
        </div>

        <nav className="flex-1 py-6 px-3 flex flex-col gap-2">
          <Link to="/admin" className={`flex items-center gap-3 px-4 py-3 rounded-md transition-colors ${isActive('/admin') ? 'bg-emerald-600 text-white' : 'hover:bg-zinc-800 hover:text-white'}`}>
            <LayoutDashboard className="w-5 h-5" />
            Dashboard
          </Link>
          <Link to="/admin/productos" className={`flex items-center gap-3 px-4 py-3 rounded-md transition-colors ${isActive('/admin/productos') ? 'bg-emerald-600 text-white' : 'hover:bg-zinc-800 hover:text-white'}`}>
            <Package className="w-5 h-5" />
            Productos
          </Link>
          <Link to="/admin/categorias" className={`flex items-center gap-3 px-4 py-3 rounded-md transition-colors ${isActive('/admin/categorias') ? 'bg-emerald-600 text-white' : 'hover:bg-zinc-800 hover:text-white'}`}>
            <Tags className="w-5 h-5" />
            Categorías
          </Link>
          <Link to="/admin/etiquetas" className={`flex items-center gap-3 px-4 py-3 rounded-md transition-colors ${isActive('/admin/etiquetas') ? 'bg-emerald-600 text-white' : 'hover:bg-zinc-800 hover:text-white'}`}>
            <Printer className="w-5 h-5" />
            Imprimir Etiquetas
          </Link>
        </nav>

        <div className="p-4 border-t border-zinc-800">
          <button className="flex items-center gap-3 px-4 py-3 w-full text-left text-zinc-400 hover:text-red-400 hover:bg-zinc-800 rounded-md transition-colors">
            <LogOut className="w-5 h-5" />
            Cerrar Sesión
          </button>
        </div>
      </aside>

      {/* CONTENIDO PRINCIPAL */}
      <main className="flex-1 overflow-y-auto">
        <div className="p-8 max-w-6xl mx-auto">
          {/* Aquí se inyectarán las páginas del admin gracias a <Outlet /> */}
          <Outlet /> 
        </div>
      </main>

    </div>
  );
}