import { useState, useEffect } from 'react';
import { supabase } from '../../config/supabaseClient';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { TrendingUp, Calendar, DollarSign, Package } from 'lucide-react';

export default function SalesHistory() {
    const [ventas, setVentas] = useState([]);
    const [datosGrafica, setDatosGrafica] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [totalIngresos, setTotalIngresos] = useState(0);

    useEffect(() => {
        fetchVentas();
    }, []);

    const fetchVentas = async () => {
        try {
            setCargando(true);

            // Traer las ventas ordenadas por la más reciente
            const { data, error } = await supabase
                .from('ventas')
                .select('*')
                .order('fecha_venta', { ascending: false });

            if (error) throw error;

            setVentas(data || []);

            // Procesar datos para la gráfica (Agrupar por fecha y sumar totales)
            const datosAgrupados = (data || []).reduce((acc, venta) => {
                // Formatear la fecha a 'DD/MM/YYYY'
                const fecha = new Date(venta.fecha_venta).toLocaleDateString('es-MX', {
                    month: 'short', day: 'numeric'
                });

                if (!acc[fecha]) acc[fecha] = { fecha, total: 0 };
                acc[fecha].total += Number(venta.precio_venta);
                return acc;
            }, {});

            // Convertir el objeto a un arreglo y revertirlo para que la gráfica vaya de más viejo a más nuevo
            const arregloGrafica = Object.values(datosAgrupados).reverse();
            setDatosGrafica(arregloGrafica);

            // Calcular ingreso histórico total
            const sumaTotal = (data || []).reduce((sum, v) => sum + Number(v.precio_venta), 0);
            setTotalIngresos(sumaTotal);

        } catch (error) {
            console.error("Error al cargar ventas:", error.message);
        } finally {
            setCargando(false);
        }
    };

    if (cargando) {
        return (
            <div className="flex justify-center items-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
            </div>
        );
    }

    return (
        <div className="max-w-6xl mx-auto p-4 sm:p-6 space-y-6">

            {/* Encabezado y Resumen */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-zinc-800">Historial de Ventas</h1>
                    <p className="text-zinc-500">Analiza tus ingresos y registro de salidas.</p>
                </div>

                <div className="bg-emerald-50 border border-emerald-100 p-4 rounded-xl flex items-center gap-4">
                    <div className="bg-emerald-500 p-3 rounded-lg text-white">
                        <TrendingUp size={24} />
                    </div>
                    <div>
                        <p className="text-sm text-emerald-600 font-medium">Ingresos Totales</p>
                        <p className="text-2xl font-bold text-emerald-700">
                            ${totalIngresos.toLocaleString('es-MX', { minimumFractionDigits: 2 })}
                        </p>
                    </div>
                </div>
            </div>

            {/* Gráfica de Ventas */}
            <div className="bg-white p-6 rounded-xl border border-zinc-200 shadow-sm">
                <h2 className="text-lg font-semibold text-zinc-800 mb-6 flex items-center gap-2">
                    <Calendar size={20} className="text-zinc-500" />
                    Ingresos por Día
                </h2>

                <div className="h-72 w-full">
                    {datosGrafica.length > 0 ? (
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={datosGrafica} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                                <defs>
                                    <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e4e4e7" />
                                <XAxis dataKey="fecha" tick={{ fill: '#71717a', fontSize: 12 }} tickLine={false} axisLine={false} />
                                <YAxis tick={{ fill: '#71717a', fontSize: 12 }} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value}`} />
                                <Tooltip
                                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                    formatter={(value) => [`$${value}`, 'Ingresos']}
                                />
                                <Area type="monotone" dataKey="total" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorTotal)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    ) : (
                        <div className="h-full flex items-center justify-center text-zinc-400">
                            Aún no hay datos de ventas para mostrar.
                        </div>
                    )}
                </div>
            </div>

            {/* Tabla de Historial Detallado */}
            <div className="bg-white rounded-xl border border-zinc-200 shadow-sm overflow-hidden">
                <div className="p-6 border-b border-zinc-200">
                    <h2 className="text-lg font-semibold text-zinc-800 flex items-center gap-2">
                        <Package size={20} className="text-zinc-500" />
                        Registro Detallado
                    </h2>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-zinc-50 text-zinc-500 text-sm">
                                <th className="p-4 font-medium">Fecha</th>
                                <th className="p-4 font-medium">Producto</th>
                                <th className="p-4 font-medium">Tipo de Venta</th>
                                <th className="p-4 font-medium">Precio Final</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-zinc-200">
                            {ventas.length > 0 ? (
                                ventas.map((venta) => (
                                    <tr key={venta.id} className="hover:bg-zinc-50 transition-colors">
                                        <td className="p-4 text-sm text-zinc-600">
                                            {new Date(venta.fecha_venta).toLocaleDateString('es-MX', {
                                                year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
                                            })}
                                        </td>
                                        <td className="p-4 text-sm font-medium text-zinc-800">
                                            {venta.nombre_producto}
                                        </td>
                                        <td className="p-4 text-sm">
                                            <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${venta.tipo_venta === 'original'
                                                    ? 'bg-blue-100 text-blue-700'
                                                    : 'bg-orange-100 text-orange-700'
                                                }`}>
                                                {venta.tipo_venta === 'original' ? 'Precio Original' : 'Negociado'}
                                            </span>
                                        </td>
                                        <td className="p-4 text-sm font-semibold text-zinc-800 flex items-center gap-1">
                                            <DollarSign size={14} className="text-emerald-600" />
                                            {Number(venta.precio_venta).toLocaleString('es-MX', { minimumFractionDigits: 2 })}
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="4" className="p-8 text-center text-zinc-500">
                                        No se han registrado ventas todavía.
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