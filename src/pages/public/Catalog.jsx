import { Link, useSearchParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { supabase } from '../../config/supabaseClient';
// 1. Importamos el contexto de autenticación para saber si es administrador
import { useAuth } from '../../context/AuthContext'; // Verifica que esta ruta coincida con tu proyecto

export default function Catalog() {
  const [productos, setProductos] = useState([]);
  const [categorias, setCategorias] = useState([]);

  // 2. Extraemos el estado del usuario
  const { user } = useAuth();

  const [searchParams, setSearchParams] = useSearchParams();
  const terminoBusqueda = searchParams.get('q');
  const categoriaSeleccionada = searchParams.get('categoria');

  // Efecto para cargar las categorías
  useEffect(() => {
    async function fetchCategorias() {
      const { data, error } = await supabase.from('categorias').select('*');
      if (!error && data) {
        setCategorias(data);
      }
    }
    fetchCategorias();
  }, []);

  // Efecto para cargar productos
  useEffect(() => {
    async function fetchProductos() {
      let query = supabase.from('productos').select('*');

      // Si hay un término de búsqueda, filtramos por nombre
      if (terminoBusqueda) {
        query = query.ilike('nombre', `%${terminoBusqueda}%`);
      }

      // Si hay una categoría seleccionada, filtramos por su ID
      if (categoriaSeleccionada) {
        query = query.eq('categoria_id', categoriaSeleccionada);
      }

      // 3. NUEVO: Si NO hay usuario (es un comprador), ocultamos los agotados
      if (!user) {
        query = query.gt('stock', 0); // gt significa "greater than" (mayor que) cero
      }

      const { data, error } = await query;
      if (error) {
        console.error("Error al traer productos:", error);
      } else {
        setProductos(data);
      }
    }

    fetchProductos();
  }, [terminoBusqueda, categoriaSeleccionada, user]); // 4. Agregamos 'user' a las dependencias

  // Función para manejar el cambio en el selector de categoría
  const handleCategoriaChange = (e) => {
    const nuevaCategoria = e.target.value;
    const nuevosParams = new URLSearchParams(searchParams);

    if (nuevaCategoria) {
      nuevosParams.set('categoria', nuevaCategoria);
    } else {
      nuevosParams.delete('categoria');
    }

    setSearchParams(nuevosParams);
  };

  return (
    <main className="max-w-7xl mx-auto p-4 py-8">
      {/* Cabecera con Título y Filtro */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-6">
        <h2 className="text-xl font-light text-gray-800">
          {terminoBusqueda
            ? `Resultados para "${terminoBusqueda}"`
            : "Descubre nuestro inventario"
          }
        </h2>

        {/* Select para filtrar por categorías */}
        <div className="flex items-center gap-2">
          <label htmlFor="categoriaFiltro" className="text-sm text-gray-600 font-medium">
            Categoría:
          </label>
          <select
            id="categoriaFiltro"
            value={categoriaSeleccionada || ""}
            onChange={handleCategoriaChange}
            className="bg-white border border-gray-300 text-gray-700 text-sm rounded-md focus:ring-emerald-500 focus:border-emerald-500 block p-2 outline-none cursor-pointer"
          >
            <option value="">Todas las categorías</option>
            {categorias.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.nombre}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Cuadrícula de tarjetas */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {productos.length === 0 ? (
          <p className="col-span-full text-center text-gray-500 py-10">
            {terminoBusqueda || categoriaSeleccionada
              ? "No se encontraron productos con estos filtros."
              : "Cargando productos o inventario vacío..."
            }
          </p>
        ) : (
          productos.map((prod) => (
            <Link
              to={`/producto/${prod.id}`}
              key={prod.id}
              className="bg-white rounded-md shadow-sm hover:shadow-lg transition-shadow overflow-hidden flex flex-col cursor-pointer border border-transparent hover:border-zinc-300"
            >
              {/* Espacio para la foto */}
              <div className="h-48 bg-gray-100 flex items-center justify-center border-b border-gray-100">
                {prod.imagenes && prod.imagenes.length > 0 ? (
                  <img
                    src={prod.imagenes[0]}
                    alt={prod.nombre}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span className="text-gray-400 text-sm">Sin imagen</span>
                )}
              </div>

              {/* Información del producto */}
              <div className="p-4 flex flex-col flex-grow">
                <h3 className="text-2xl font-semibold text-emerald-600">
                  ${prod.precio}
                </h3>
                <p className="text-sm text-gray-500 mt-1 line-clamp-2">
                  {prod.nombre}
                </p>

                {/* Etiqueta de Stock */}
                <div className="mt-auto pt-4">
                  <span className={`text-xs font-semibold px-2 py-1 rounded-sm ${prod.stock > 0 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                    {prod.stock > 0 ? `Stock: ${prod.stock} disponibles` : 'Agotado'}
                  </span>
                </div>
              </div>
            </Link>
          ))
        )}
      </div>
    </main>
  );
}