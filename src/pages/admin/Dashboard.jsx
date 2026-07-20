import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../../config/supabaseClient'; // Asegúrate de que la ruta sea correcta
import { Package, AlertTriangle, DollarSign, Activity, ArrowRight, TrendingUp } from 'lucide-react';

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalProductos: 0,
    bajoStock: 0,
    valorInventario: 0
  });
  const [productosRecientes, setProductosRecientes] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setCargando(true);
      setError(null);

      // 1. Obtener Total de Productos (Head: true para que sea ultra rápido)
      const { count: countProductos, error: errorProductos } = await supabase
        .from('productos')
        .select('*', { count: 'exact', head: true });
      if (errorProductos) throw errorProductos;

      // 2. Obtener Cantidad de Productos con Bajo Stock (≤ 5)
      const { count: countBajoStock, error: errorStock } = await supabase
        .from('productos')
        .select('*', { count: 'exact', head: true })
        .lte('stock', 5);
      if (errorStock) throw errorStock;

      // 3. Calcular el Valor del Inventario
      // Traemos únicamente las columnas de precio y stock de todos los productos para no saturar de datos
      const { data: productosPrecios, error: errorValores } = await supabase
        .from('productos')
        .select('precio, stock');
      if (errorValores) throw errorValores;

      // Calculamos la sumatoria (precio * stock) de cada registro
      const totalValor = (productosPrecios || []).reduce((acumulador, item) => {
        const precio = parseFloat(item.precio) || 0;
        const stock = parseInt(item.stock) || 0;
        return acumulador + (precio * stock);
      }, 0);

      // 4. Obtener los 5 productos más recientes
      const { data: recientes, error: errorRecientes } = await supabase
        .from('productos')
        .select(`
          id, 
          nombre, 
          precio, 
          stock,
          categorias (nombre)
        `)
        .order('created_at', { ascending: false })
        .limit(5);
      if (errorRecientes) throw errorRecientes;

      // Guardamos todo en el estado
      setStats({
        totalProductos: countProductos || 0,
        bajoStock: countBajoStock || 0,
        valorInventario: totalValor
      });
      setProductosRecientes(recientes || []);

    } catch (err) {
      console.error("Error al cargar el dashboard:", err.message);
      setError("No se pudieron cargar las estadísticas del sistema.");
    } finally {
      setCargando(false);
    }
  };

  if (cargando) {
    return (
      <div className="flex justify-center items-center h-full min-h-[50vh]">
        <Activity className="w-8 h-8 text-blue-500 animate-spin mr-3" />
        <p className="text-xl text-gray-600">Cargando panel de control...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 p-4 rounded-md border border-red-200 mt-6 mx-6">
        <p className="text-red-600">{error}</p>
        <button onClick={fetchDashboardData} className="mt-2 text-sm font-medium text-red-800 hover:underline">
          Reintentar
        </button>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Panel de Control</h1>

      {/* Tarjetas de Estadísticas */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">

        {/* Tarjeta: Total Productos */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 flex items-center">
          <div className="p-4 rounded-full bg-blue-100 text-blue-600 mr-4">
            <Package className="w-8 h-8" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">Total Productos</p>
            <p className="text-3xl font-bold text-gray-900">{stats.totalProductos}</p>
          </div>
        </div>

        {/* Tarjeta: Alertas de Stock */}
        {/* <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 flex items-center">
          <div className="p-4 rounded-full bg-red-100 text-red-600 mr-4">
            <AlertTriangle className="w-8 h-8" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">Bajo Stock (≤ 5)</p>
            <p className="text-3xl font-bold text-gray-900">{stats.bajoStock}</p>
          </div>
        </div> */}

        {/* Tarjeta: Valor Total del Inventario */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 flex items-center">
          <div className="p-4 rounded-full bg-green-100 text-green-600 mr-4">
            <DollarSign className="w-8 h-8" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">Valor del Inventario</p>
            <p className="text-3xl font-bold text-gray-950">
              {/* Formateamos a formato moneda local (ej. $12,500.00) */}
              ${stats.valorInventario.toLocaleString('es-MX', {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2
              })}
            </p>
          </div>
        </div>

      </div>

      {/* --- NUEVA SECCIÓN: Accesos Rápidos --- */}
      <h2 className="text-xl font-bold text-gray-900 mb-4">Accesos Rápidos</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">

        {/* Tarjeta para Historial de Ventas */}
        <Link
          to="/admin/ventas"
          className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md hover:border-emerald-500 transition-all flex flex-col items-center justify-center gap-3 cursor-pointer group"
        >
          <div className="bg-emerald-50 p-4 rounded-full text-emerald-600 group-hover:bg-emerald-500 group-hover:text-white transition-colors duration-300">
            <TrendingUp size={32} />
          </div>
          <h2 className="text-lg font-semibold text-gray-800 text-center">Historial de Ventas</h2>
          <p className="text-sm text-gray-500 text-center">
            Analiza tus ingresos y registro de salidas
          </p>
        </Link>

        {/* NOTA: En el futuro puedes agregar más tarjetas aquí como "Nuevo Producto" o "Categorías" */}

      </div>
      {/* ------------------------------------- */}

      {/* Sección de Productos Recientes */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center bg-gray-50">
          <h2 className="text-lg font-semibold text-gray-800">Últimos Productos Agregados</h2>
          <Link to="/" className="text-sm text-blue-600 hover:text-blue-800 font-medium flex items-center">
            Ver todos <ArrowRight className="w-4 h-4 ml-1" />
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-gray-600">
            <thead className="bg-white text-gray-900 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 font-medium">Nombre</th>
                <th className="px-6 py-3 font-medium">Categoría</th>
                <th className="px-6 py-3 font-medium">Precio</th>
                <th className="px-6 py-3 font-medium text-center">Stock</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {productosRecientes.length > 0 ? (
                productosRecientes.map((producto) => (
                  <tr key={producto.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 font-medium text-gray-900">
                      <Link to={`/producto/${producto.id}`} className="hover:text-blue-600">
                        {producto.nombre}
                      </Link>
                    </td>
                    <td className="px-6 py-4">
                      {producto.categorias?.nombre || 'Sin categoría'}
                    </td>
                    <td className="px-6 py-4">${producto.precio}</td>
                    <td className="px-6 py-4 text-center">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${producto.stock > 5 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                        }`}>
                        {producto.stock}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="4" className="px-6 py-8 text-center text-gray-500">
                    Aún no hay productos registrados.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}