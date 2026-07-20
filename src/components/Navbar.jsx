import { useState } from 'react';
import { Search, LayoutDashboard } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();
  const { user } = useAuth();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim() !== '') {
      navigate(`/?q=${encodeURIComponent(searchTerm.trim())}`);
    } else {
      navigate('/');
    }
  };

  return (
    <header className="bg-zinc-900 py-3 px-4 shadow-md">
      {/* 1. Cambiamos el contenedor agregando flex-wrap para permitir saltos de línea en celulares */}
      <div className="max-w-7xl mx-auto flex flex-wrap md:flex-nowrap items-center justify-between gap-3 md:gap-4">

        {/* Logo - Añadimos shrink-0 para que no se encoja */}
        <Link to="/" className="shrink-0">
          <h1 className="text-2xl font-bold text-white tracking-wide cursor-pointer hover:text-zinc-200 transition-colors">
            Vesta
          </h1>
        </Link>

        {/* Formulario de Búsqueda */}
        {/* 2. Añadimos 'order-last w-full' para mandarlo abajo en móviles, y 'md:order-none md:w-auto' para pantallas grandes */}
        <form
          onSubmit={handleSearch}
          className="order-last md:order-none w-full md:w-auto flex-1 max-w-2xl flex items-center bg-zinc-100 rounded-md px-3 py-2 shadow-inner focus-within:ring-2 focus-within:ring-emerald-500 transition-all"
        >
          <input
            type="text"
            placeholder="Buscar productos, marcas y más..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-transparent outline-none text-zinc-800 placeholder-zinc-500 text-sm"
          />
          <button type="submit" className="outline-none flex items-center">
            <Search className="text-zinc-500 w-5 h-5 cursor-pointer hover:text-emerald-600 transition-colors" />
          </button>
        </form>

        {/* Enlaces de usuario */}
        {/* 3. Quitamos el 'hidden', dejamos solo 'flex' y agregamos shrink-0 */}
        <div className="flex shrink-0 items-center gap-4 font-medium text-zinc-300 text-sm">
          <Link
            to={user ? "/admin" : "/login"}
            className={`cursor-pointer transition-colors flex items-center gap-2 px-3 py-1.5 rounded-md ${user ? "bg-emerald-600 text-white hover:bg-emerald-700" : "hover:text-white"
              }`}
          >
            {user ? (
              <>
                <LayoutDashboard className="w-4 h-4" />
                {/* 4. Opcional: Acortamos el texto en celulares muy pequeños para evitar que se desborde */}
                <span className="hidden sm:inline">Panel Admin</span>
                <span className="sm:hidden">Admin</span>
              </>
            ) : (
              'Ingresa'
            )}
          </Link>
        </div>

      </div>
    </header>
  );
}