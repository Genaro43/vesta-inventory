import { useState, useEffect } from 'react';
import { Plus, Trash2 } from 'lucide-react'; // Eliminé 'Tags' porque ya no lo usamos
import { supabase } from '../../config/supabaseClient'; // Verifica que esta ruta siga siendo la correcta

export default function CategoriesManage() {
  const [categorias, setCategorias] = useState([]);
  const [nuevaCategoria, setNuevaCategoria] = useState('');

  useEffect(() => {
    fetchCategorias();
  }, []);

  async function fetchCategorias() {
    const { data, error } = await supabase.from('categorias').select('*');
    if (error) {
      console.error("Error al cargar categorías:", error);
    } else {
      setCategorias(data || []);
    }
  }

  const guardarCategoria = async (e) => {
    e.preventDefault();
    if (nuevaCategoria.trim() === '') return;

    const { data, error } = await supabase
      .from('categorias')
      .insert([{ nombre: nuevaCategoria }]); // Solo guardamos el nombre

    if (error) {
      console.error("Error al guardar categoría:", error);
    } else {
      setNuevaCategoria('');
      fetchCategorias();
    }
  };

  const eliminarCategoria = async (id) => {
    if (!confirm("¿Estás seguro de eliminar esta categoría?")) return;
    const { error } = await supabase.from('categorias').delete().eq('id', id);
    if (error) alert("Error al eliminar: " + error.message);
    else fetchCategorias(); // Recarga la tabla automáticamente al eliminar
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          {/* Cambié el título para que tenga sentido */}
          <h2 className="text-3xl font-bold text-zinc-900">Categorías</h2>
          <p className="text-zinc-500 mt-1 text-sm">Administra los departamentos de tu inventario.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

        {/* LADO IZQUIERDO: Formulario (Ahora mucho más limpio) */}
        <div className="lg:col-span-1 bg-white p-6 rounded-xl shadow-sm border border-zinc-200 h-fit">
          <h3 className="text-lg font-semibold text-zinc-800 mb-4 flex items-center gap-2">
            <Plus className="w-5 h-5 text-emerald-600" /> Nueva Categoría
          </h3>
          <form onSubmit={guardarCategoria}>
            <div className="mb-4">
              <label className="block text-sm font-medium text-zinc-700 mb-1">Nombre de la categoría</label>
              <input
                type="text"
                value={nuevaCategoria}
                onChange={(e) => setNuevaCategoria(e.target.value)}
                placeholder="Ej. Herramientas, Electrónica..."
                className="w-full border border-zinc-300 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-emerald-500 outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-emerald-600 text-white py-2 rounded-md hover:bg-emerald-700 transition-colors font-medium mt-2"
            >
              Guardar Categoría
            </button>
          </form>
        </div>

        {/* LADO DERECHO: Tabla de Categorías */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl shadow-sm border border-zinc-200 overflow-hidden">
            <table className="w-full text-left">
              <thead className="bg-zinc-50 border-b">
                <tr>
                  <th className="px-6 py-4 font-semibold text-zinc-700">Categoría</th>
                  {/* Eliminada la columna de Atributos */}
                  <th className="px-6 py-4 font-semibold text-zinc-700 text-right">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {categorias.map((cat) => (
                  <tr key={cat.id} className="border-b hover:bg-zinc-50 transition-colors">
                    <td className="px-6 py-4 font-medium text-zinc-900">{cat.nombre}</td>

                    <td className="px-6 py-4 text-right">
                      <button
                        onClick={() => eliminarCategoria(cat.id)}
                        className="text-zinc-400 hover:text-red-500 transition-colors p-2 rounded-full hover:bg-red-50"
                        title="Eliminar"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}

                {/* Mensaje por si no hay categorías registradas */}
                {categorias.length === 0 && (
                  <tr>
                    {/* Se ajustó el colSpan de 3 a 2 */}
                    <td colSpan="2" className="px-6 py-8 text-center text-zinc-500 text-sm">
                      No hay categorías registradas. Agrega tu primera categoría.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
}