import React, { useState, useEffect } from 'react';
import { supabase } from '../../config/supabaseClient'; // Ajusta la ruta si es diferente
import PrintLabel from './PrintLabel'; // Asegúrate de importar el componente que me pasaste

export default function ProductsManage() {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);

  // Se ejecuta al cargar la pantalla
  useEffect(() => {
    fetchProductos();
  }, []);

  // Función para traer los productos de la DB en Supabase
  const fetchProductos = async () => {
    try {
      const { data, error } = await supabase
        .from('productos')
        .select('*')
        .order('nombre', { ascending: true }); // Opcional: los ordena por nombre

      if (error) {
        console.error("Error al cargar productos:", error);
      } else {
        setProductos(data || []);
      }
    } catch (error) {
      console.error("Error de conexión:", error);
    } finally {
      setCargando(false);
    }
  };

  if (cargando) {
    return <div className="p-8 text-center text-gray-500">Cargando inventario desde la base de datos...</div>;
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-slate-800 mb-6">Gestión de Productos</h1>

      <div className="overflow-x-auto bg-white rounded-lg shadow">
        <table className="min-w-full border-collapse">
          <thead className="bg-slate-100 border-b-2 border-slate-200">
            <tr>
              <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">Nombre</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">Precio</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">Stock</th>
              <th className="px-4 py-3 text-center text-sm font-semibold text-slate-700">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">

            {/* Aquí iteramos sobre la lista de productos descargados de la DB */}
            {productos.map((producto) => (
              <tr key={producto.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-4 py-3 text-sm">{producto.nombre}</td>
                <td className="px-4 py-3 text-sm">
                  ${producto.precio?.toLocaleString('es-MX', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </td>
                <td className="px-4 py-3 text-sm">{producto.stock}</td>

                <td className="px-4 py-3 flex justify-center gap-2">
                  {/* --- AQUÍ ESTÁ LA SOLUCIÓN --- */}
                  {/* Le pasamos el objeto 'producto' completo desde la DB al componente QR */}
                  <PrintLabel producto={producto} />

                  {/* (Aquí puedes poner tus otros botones como Editar o Eliminar) */}
                </td>
              </tr>
            ))}

            {/* Mensaje si la base de datos está vacía */}
            {productos.length === 0 && (
              <tr>
                <td colSpan="4" className="px-4 py-8 text-center text-slate-500">
                  No hay productos registrados en el inventario.
                </td>
              </tr>
            )}

          </tbody>
        </table>
      </div>
    </div>
  );
}