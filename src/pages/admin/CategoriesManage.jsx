import { useState } from 'react';
import { Plus, Trash2, Tags } from 'lucide-react';

export default function CategoriesManage() {
  // Estado simulado para nuestras categorías
  const [categorias, setCategorias] = useState([
    { id: 1, nombre: 'Electrónica', atributos: ['Marca', 'Garantía', 'Voltaje'] },
    { id: 2, nombre: 'Ropa', atributos: ['Talla', 'Color', 'Material'] }
  ]);

  // Estados para el formulario de nueva categoría
  const [nuevaCategoria, setNuevaCategoria] = useState('');
  const [nuevoAtributo, setNuevoAtributo] = useState('');
  const [atributosTemp, setAtributosTemp] = useState([]);

  // Funciones para manejar el formulario
  const agregarAtributo = () => {
    if (nuevoAtributo.trim() !== '' && !atributosTemp.includes(nuevoAtributo.trim())) {
      setAtributosTemp([...atributosTemp, nuevoAtributo.trim()]);
      setNuevoAtributo('');
    }
  };

  const guardarCategoria = (e) => {
    e.preventDefault();
    if (nuevaCategoria.trim() === '') return;

    const nueva = {
      id: Date.now(),
      nombre: nuevaCategoria,
      atributos: atributosTemp
    };

    setCategorias([...categorias, nueva]);
    setNuevaCategoria('');
    setAtributosTemp([]);
  };

  const eliminarCategoria = (id) => {
    setCategorias(categorias.filter(cat => cat.id !== id));
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-3xl font-bold text-zinc-900">Categorías y Atributos</h2>
          <p className="text-zinc-500 mt-1 text-sm">Administra los departamentos y sus características dinámicas.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* PANEL IZQUIERDO: Formulario para crear */}
        <div className="lg:col-span-1 bg-white p-6 rounded-xl shadow-sm border border-zinc-200 h-fit">
          <h3 className="text-lg font-semibold text-zinc-800 mb-4 flex items-center gap-2">
            <Plus className="w-5 h-5 text-emerald-600" />
            Nueva Categoría
          </h3>
          
          <form onSubmit={guardarCategoria}>
            <div className="mb-4">
              <label className="block text-sm font-medium text-zinc-700 mb-1">Nombre de la categoría</label>
              <input 
                type="text" 
                placeholder="Ej. Calzado"
                value={nuevaCategoria}
                onChange={(e) => setNuevaCategoria(e.target.value)}
                className="w-full border border-zinc-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
              />
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium text-zinc-700 mb-1">Atributos (Opcional)</label>
              <div className="flex gap-2 mb-2">
                <input 
                  type="text" 
                  placeholder="Ej. Talla"
                  value={nuevoAtributo}
                  onChange={(e) => setNuevoAtributo(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), agregarAtributo())}
                  className="flex-1 border border-zinc-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
                <button 
                  type="button"
                  onClick={agregarAtributo}
                  className="bg-zinc-100 text-zinc-600 px-3 py-2 rounded-md border border-zinc-300 hover:bg-zinc-200 transition-colors text-sm font-medium"
                >
                  Añadir
                </button>
              </div>
              
              {/* Chips de atributos temporales */}
              {atributosTemp.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-3 p-3 bg-zinc-50 rounded-md border border-zinc-200">
                  {atributosTemp.map((attr, index) => (
                    <span key={index} className="bg-emerald-100 text-emerald-700 text-xs px-2 py-1 rounded-full flex items-center gap-1 font-medium">
                      {attr}
                      <button 
                        type="button" 
                        onClick={() => setAtributosTemp(atributosTemp.filter((_, i) => i !== index))}
                        className="hover:text-emerald-900 ml-1"
                      >
                        &times;
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>

            <button 
              type="submit" 
              disabled={!nuevaCategoria.trim()}
              className="w-full bg-emerald-600 text-white py-2 rounded-md text-sm font-medium hover:bg-emerald-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed mt-2"
            >
              Guardar Categoría
            </button>
          </form>
        </div>

        {/* PANEL DERECHO: Lista de Categorías */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl shadow-sm border border-zinc-200 overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-zinc-50 border-b border-zinc-200 text-sm">
                  <th className="px-6 py-4 font-semibold text-zinc-700">Categoría</th>
                  <th className="px-6 py-4 font-semibold text-zinc-700">Atributos Requeridos</th>
                  <th className="px-6 py-4 font-semibold text-zinc-700 text-right">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {categorias.length === 0 ? (
                  <tr>
                    <td colSpan="3" className="px-6 py-8 text-center text-zinc-500 text-sm">
                      No hay categorías registradas aún.
                    </td>
                  </tr>
                ) : (
                  categorias.map((cat) => (
                    <tr key={cat.id} className="border-b border-zinc-100 hover:bg-zinc-50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-emerald-50 text-emerald-600 rounded-md">
                            <Tags className="w-4 h-4" />
                          </div>
                          <span className="font-medium text-zinc-900">{cat.nombre}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex flex-wrap gap-1">
                          {cat.atributos.length > 0 ? (
                            cat.atributos.map((attr, idx) => (
                              <span key={idx} className="bg-zinc-100 text-zinc-600 text-xs px-2 py-1 rounded-md border border-zinc-200">
                                {attr}
                              </span>
                            ))
                          ) : (
                            <span className="text-zinc-400 text-xs italic">Sin atributos</span>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button 
                          onClick={() => eliminarCategoria(cat.id)}
                          className="text-zinc-400 hover:text-red-500 transition-colors p-2"
                          title="Eliminar"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
}