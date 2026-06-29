import { Package, AlertTriangle, TrendingUp } from 'lucide-react';

export default function Dashboard() {
  return (
    <div>
      <h2 className="text-3xl font-bold text-zinc-900 mb-8">Resumen de Inventario</h2>
      
      {/* Tarjetas de estadísticas */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-zinc-200 flex items-center gap-4">
          <div className="p-4 bg-emerald-100 text-emerald-600 rounded-lg">
            <Package className="w-8 h-8" />
          </div>
          <div>
            <p className="text-sm text-zinc-500 font-medium">Total de Productos</p>
            <p className="text-2xl font-bold text-zinc-900">124</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-zinc-200 flex items-center gap-4">
          <div className="p-4 bg-amber-100 text-amber-600 rounded-lg">
            <TrendingUp className="w-8 h-8" />
          </div>
          <div>
            <p className="text-sm text-zinc-500 font-medium">Valor del Inventario</p>
            <p className="text-2xl font-bold text-zinc-900">$45,200</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-zinc-200 flex items-center gap-4">
          <div className="p-4 bg-red-100 text-red-600 rounded-lg">
            <AlertTriangle className="w-8 h-8" />
          </div>
          <div>
            <p className="text-sm text-zinc-500 font-medium">Stock Bajo / Agotado</p>
            <p className="text-2xl font-bold text-zinc-900">8</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-zinc-200 p-6">
        <h3 className="text-lg font-semibold text-zinc-800 mb-4">Bienvenido a tu centro de control</h3>
        <p className="text-zinc-600 text-sm">
          Desde el menú lateral puedes gestionar tus categorías, agregar nuevos productos, ajustar inventarios y generar las etiquetas para tu impresora térmica.
        </p>
      </div>
    </div>
  );
}