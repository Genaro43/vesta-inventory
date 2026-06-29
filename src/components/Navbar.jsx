import { Search } from 'lucide-react';

export default function Navbar() {
  return (
    <header className="bg-zinc-900 py-3 px-4 shadow-md">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        {/* Logo */}
        <h1 className="text-2xl font-bold text-white tracking-wide">Vesta</h1>
        
        {/* Barra de Búsqueda */}
        <div className="flex-1 max-w-2xl flex items-center bg-zinc-100 rounded-md px-3 py-2 shadow-inner focus-within:ring-2 focus-within:ring-emerald-500 transition-all">
          <input
            type="text"
            placeholder="Buscar productos, marcas y más..."
            className="w-full bg-transparent outline-none text-zinc-800 placeholder-zinc-500 text-sm"
          />
          <Search className="text-zinc-500 w-5 h-5 cursor-pointer hover:text-emerald-600 transition-colors" />
        </div>
        
        {/* Enlaces de usuario */}
        <div className="hidden md:flex items-center gap-4 font-medium text-zinc-300 text-sm">
          <span className="cursor-pointer hover:text-white transition-colors">Crear cuenta</span>
          <span className="cursor-pointer hover:text-white transition-colors">Ingresa</span>
        </div>
      </div>
    </header>
  );
}