import { useState } from 'react';
import Barcode from 'react-barcode';
import { Printer, Search, Info } from 'lucide-react';

export default function PrintLabels() {
  // Datos simulados (en el futuro vendrán de Supabase)
  const [productos] = useState([
    { id: '750100012345', nombre: 'Laptop HP Pavilion 15" 8GB RAM', precio: 12500, atributos: 'Color: Plata' },
    { id: '750100098765', nombre: 'Tenis Deportivos Running', precio: 2300, atributos: 'Talla: 27' },
    { id: '750100045678', nombre: 'Monitor Samsung 24" Full HD', precio: 3200, atributos: 'Refurbished' }
  ]);

  const [productoSeleccionado, setProductoSeleccionado] = useState(productos[0]);

  // Función que dispara la ventana de impresión del navegador
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="relative">
      
      {/* =========================================================================
          INTERFAZ WEB (Todo esto se ocultará al momento de imprimir gracias a print:hidden)
          ========================================================================= */}
      <div className="print:hidden">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold text-zinc-900">Impresión de Etiquetas</h2>
            <p className="text-zinc-500 mt-1 text-sm">Genera etiquetas térmicas con código de barras para tus productos.</p>
          </div>
          <button 
            onClick={handlePrint}
            className="flex items-center gap-2 bg-zinc-900 text-white px-5 py-2.5 rounded-md font-medium hover:bg-zinc-800 transition-colors shadow-sm"
          >
            <Printer className="w-5 h-5" />
            Imprimir Etiqueta
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Panel Izquierdo: Selección de Producto */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-zinc-200">
            <h3 className="text-lg font-semibold text-zinc-800 mb-4">Seleccionar Producto</h3>
            
            <div className="flex items-center bg-zinc-50 border border-zinc-200 rounded-md px-3 py-2 mb-4">
              <Search className="text-zinc-400 w-5 h-5 mr-2" />
              <input type="text" placeholder="Buscar producto..." className="w-full bg-transparent outline-none text-sm" />
            </div>

            <div className="space-y-2 max-h-96 overflow-y-auto pr-2">
              {productos.map(prod => (
                <div 
                  key={prod.id} 
                  onClick={() => setProductoSeleccionado(prod)}
                  className={`p-3 rounded-lg border cursor-pointer transition-colors flex justify-between items-center ${
                    productoSeleccionado.id === prod.id ? 'border-emerald-500 bg-emerald-50' : 'border-zinc-200 hover:border-emerald-300'
                  }`}
                >
                  <div>
                    <p className="font-medium text-sm text-zinc-900">{prod.nombre}</p>
                    <p className="text-xs text-zinc-500 mt-0.5">SKU: {prod.id}</p>
                  </div>
                  <p className="font-semibold text-emerald-700">${prod.precio}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Panel Derecho: Vista Previa */}
          <div className="bg-zinc-100 p-6 rounded-xl border border-zinc-200 flex flex-col items-center justify-center relative overflow-hidden">
            <div className="absolute top-4 left-4 flex items-center text-zinc-400 text-xs gap-1">
              <Info className="w-4 h-4" />
              Vista previa (Formato 58mm)
            </div>
            
            {/* Contenedor visual que simula el papel de la impresora térmica */}
            <div className="bg-white shadow-lg border border-zinc-300 p-4 mt-8 flex flex-col items-center justify-center text-center" style={{ width: '58mm', minHeight: '40mm' }}>
              <h1 className="text-lg font-extrabold text-black uppercase tracking-wider mb-1">Vesta</h1>
              <p className="text-[10px] text-black font-semibold leading-tight mb-1 line-clamp-2 w-full px-2">
                {productoSeleccionado.nombre}
              </p>
              {productoSeleccionado.atributos && (
                <p className="text-[9px] text-zinc-600 mb-1">{productoSeleccionado.atributos}</p>
              )}
              <p className="text-xl font-bold text-black my-1">${productoSeleccionado.precio}</p>
              <div className="w-full flex justify-center overflow-hidden scale-90 -mt-1">
                <Barcode value={productoSeleccionado.id} width={1.5} height={40} fontSize={12} background="#ffffff" lineColor="#000000" margin={0} />
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* =========================================================================
          ETIQUETA PARA IMPRESORA (Oculta en web, solo visible al imprimir)
          ========================================================================= */}
      <div className="hidden print:flex fixed inset-0 bg-white z-[9999] items-start justify-start">
        {/* Aquí definimos el ancho exacto del rollo térmico (58mm) */}
        <div className="w-[58mm] text-black font-sans flex flex-col items-center text-center pb-4">
          <h1 className="text-xl font-extrabold uppercase tracking-wider mb-1">Vesta</h1>
          <p className="text-[11px] font-bold leading-tight mb-1">
            {productoSeleccionado.nombre}
          </p>
          {productoSeleccionado.atributos && (
            <p className="text-[10px] mb-1">{productoSeleccionado.atributos}</p>
          )}
          <p className="text-2xl font-bold my-1">${productoSeleccionado.precio}</p>
          <div className="w-full flex justify-center -ml-2">
            {/* El barcode se renderiza de nuevo exclusivamente para la impresión */}
            <Barcode value={productoSeleccionado.id} width={1.5} height={45} fontSize={12} margin={0} />
          </div>
        </div>
      </div>

    </div>
  );
}