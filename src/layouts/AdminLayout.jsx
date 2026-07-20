import { useState } from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Package, Tags, Printer, LogOut, Menu, X } from 'lucide-react';
import { supabase } from '../config/supabaseClient'; // Asegúrate de que esta ruta sea correcta

export default function AdminLayout() {
  const location = useLocation();
  const navigate = useNavigate();

  // Estado para controlar el menú en dispositivos móviles
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Función para saber si un enlace está activo y pintarlo de verde
  const isActive = (path) => location.pathname === path;

  // Función para cerrar sesión
  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate('/');
  };

  // Función para cerrar el menú al hacer clic en un enlace (solo en móvil)
  const closeMenu = () => setIsMobileMenuOpen(false);

  return (
    <div className="flex h-screen bg-zinc-100 font-sans overflow-hidden">

      {/* FONDO OSCURO PARA MÓVILES (OVERLAY) */}
      {/* Aparece cuando el menú está abierto para poder cerrarlo tocando fuera */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={closeMenu}
        ></div>
      )}

      {/* BARRA LATERAL (SIDEBAR) */}
      {/* En móvil: posición fija, deslizable. En PC: posición relativa, siempre visible */}
      <aside className={`fixed inset-y-0 left-0 w-64 bg-zinc-900 text-zinc-300 flex flex-col shadow-xl z-50 transform transition-transform duration-300 ease-in-out md:relative md:translate-x-0 ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}>

        <div className="p-6 border-b border-zinc-800 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-white tracking-wide">Vesta <span className="text-emerald-500">Admin</span></h1>
            <p className="text-xs text-zinc-500 mt-1">Panel de Vendedores</p>
          </div>
          {/* Botón de cerrar menú solo visible en móvil */}
          <button onClick={closeMenu} className="md:hidden text-zinc-400 hover:text-white">
            <X className="w-6 h-6" />
          </button>
        </div>

        <nav className="flex-1 py-6 px-3 flex flex-col gap-2 overflow-y-auto">
          <Link to="/admin" onClick={closeMenu} className={`flex items-center gap-3 px-4 py-3 rounded-md transition-colors ${isActive('/admin') ? 'bg-emerald-600 text-white' : 'hover:bg-zinc-800 hover:text-white'}`}>
            <LayoutDashboard className="w-5 h-5" />
            Dashboard
          </Link>
          <Link to="/admin/productos" onClick={closeMenu} className={`flex items-center gap-3 px-4 py-3 rounded-md transition-colors ${isActive('/admin/productos') ? 'bg-emerald-600 text-white' : 'hover:bg-zinc-800 hover:text-white'}`}>
            <Package className="w-5 h-5" />
            Productos
          </Link>
          <Link to="/admin/categorias" onClick={closeMenu} className={`flex items-center gap-3 px-4 py-3 rounded-md transition-colors ${isActive('/admin/categorias') ? 'bg-emerald-600 text-white' : 'hover:bg-zinc-800 hover:text-white'}`}>
            <Tags className="w-5 h-5" />
            Categorías
          </Link>
          <Link to="/admin/etiquetas" onClick={closeMenu} className={`flex items-center gap-3 px-4 py-3 rounded-md transition-colors ${isActive('/admin/etiquetas') ? 'bg-emerald-600 text-white' : 'hover:bg-zinc-800 hover:text-white'}`}>
            <Printer className="w-5 h-5" />
            Imprimir Etiquetas
          </Link>
        </nav>

        <div className="p-4 border-t border-zinc-800">
          {/* APLICAMOS LA FUNCIÓN handleLogout AQUÍ */}
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-3 w-full text-left text-zinc-400 hover:text-red-400 hover:bg-zinc-800 rounded-md transition-colors"
          >
            <LogOut className="w-5 h-5" />
            Cerrar Sesión
          </button>
        </div>
      </aside>

      {/* CONTENEDOR DERECHO (Header Móvil + Contenido Principal) */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden">

        {/* HEADER MÓVIL (Solo visible en pantallas pequeñas) */}
        <header className="md:hidden bg-zinc-900 px-4 py-4 flex items-center justify-between shadow-md">
          <h1 className="text-xl font-bold text-white">Vesta <span className="text-emerald-500">Admin</span></h1>
          <button
            onClick={() => setIsMobileMenuOpen(true)}
            className="text-zinc-300 hover:text-white focus:outline-none"
          >
            <Menu className="w-6 h-6" />
          </button>
        </header>

        {/* CONTENIDO PRINCIPAL */}
        <main className="flex-1 overflow-y-auto">
          <div className="p-4 md:p-8 max-w-6xl mx-auto">
            {/* Aquí se inyectarán las páginas del admin gracias a <Outlet /> */}
            <Outlet />
          </div>
        </main>
      </div>

    </div>
  );
}