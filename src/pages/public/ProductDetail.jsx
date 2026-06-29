import { useParams, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function ProductDetail() {
  const { id } = useParams();

  // Mock data: Simulamos que buscamos el producto por su ID
  const producto = {
    id: id,
    nombre: "Laptop HP Pavilion 15 pulgadas, 8GB RAM, 256GB SSD",
    precio: 12500,
    stock: 5,
    descripcion: "Excelente computadora portátil para trabajo y estudio. Cuenta con un procesador Intel Core i5 de 11va generación, pantalla Full HD y batería de larga duración. Diseño delgado y elegante en color plata.",
    atributos: {
      Marca: "HP",
      Color: "Plata",
      Almacenamiento: "256GB SSD"
    }
  };

  return (
    <main className="max-w-7xl mx-auto p-4 py-8">
      {/* Botón de regreso */}
      <Link to="/" className="inline-flex items-center text-zinc-500 hover:text-zinc-900 transition-colors mb-6 text-sm font-medium">
        <ArrowLeft className="w-4 h-4 mr-2" />
        Volver al catálogo
      </Link>

      {/* Contenedor principal: Responsivo (Columna en móvil, 2 columnas en PC) */}
      <div className="bg-white rounded-xl shadow-sm border border-zinc-200 overflow-hidden flex flex-col md:flex-row">
        
        {/* LADO IZQUIERDO: Galería de imágenes (50% en PC) */}
        <div className="w-full md:w-1/2 p-6 md:p-10 border-b md:border-b-0 md:border-r border-zinc-200">
          {/* Imagen principal (Placeholder) */}
          <div className="aspect-square bg-zinc-100 rounded-lg flex items-center justify-center mb-4">
            <span className="text-zinc-400 font-medium">Foto Principal (600x600)</span>
          </div>
          {/* Miniaturas */}
          <div className="flex gap-4">
            <div className="w-20 h-20 bg-zinc-100 rounded-md border-2 border-emerald-500 flex items-center justify-center cursor-pointer">
              <span className="text-xs text-zinc-400">1</span>
            </div>
            <div className="w-20 h-20 bg-zinc-100 rounded-md border border-zinc-200 flex items-center justify-center cursor-pointer hover:border-zinc-300">
              <span className="text-xs text-zinc-400">2</span>
            </div>
          </div>
        </div>

        {/* LADO DERECHO: Información del producto (50% en PC) */}
        <div className="w-full md:w-1/2 p-6 md:p-10 flex flex-col">
          <p className="text-sm text-zinc-500 mb-2">Código de producto: #{producto.id}0098</p>
          <h1 className="text-2xl md:text-3xl font-bold text-zinc-900 leading-tight mb-4">{producto.nombre}</h1>
          <p className="text-4xl font-semibold text-emerald-600 mb-8">${producto.precio}</p>

          {/* Atributos dinámicos */}
          <div className="mb-8">
            <h3 className="text-sm font-semibold text-zinc-900 mb-3 uppercase tracking-wider">Características:</h3>
            <div className="flex flex-wrap gap-2">
              {Object.entries(producto.atributos).map(([key, value]) => (
                <span key={key} className="bg-zinc-100 text-zinc-700 text-sm px-3 py-1.5 rounded-md border border-zinc-200">
                  <strong className="font-medium mr-1">{key}:</strong>{value}
                </span>
              ))}
            </div>
          </div>

          {/* Descripción */}
          <div className="mb-8 flex-grow">
            <h3 className="text-sm font-semibold text-zinc-900 mb-2 uppercase tracking-wider">Descripción:</h3>
            <p className="text-zinc-600 leading-relaxed text-sm md:text-base">{producto.descripcion}</p>
          </div>

          {/* Panel destacado de Stock (En lugar de botón de compra) */}
          <div className={`p-5 rounded-lg border flex items-center justify-between mt-auto ${
            producto.stock > 0 ? 'bg-emerald-50 border-emerald-200' : 'bg-red-50 border-red-200'
          }`}>
            <div>
              <p className={`font-semibold text-lg ${producto.stock > 0 ? 'text-emerald-800' : 'text-red-800'}`}>
                {producto.stock > 0 ? 'Disponible en almacén' : 'Producto Agotado'}
              </p>
              <p className={`text-sm mt-1 ${producto.stock > 0 ? 'text-emerald-600' : 'text-red-600'}`}>
                {producto.stock > 0 ? `Unidades restantes: ${producto.stock}` : 'Consulta con el vendedor para resurtido.'}
              </p>
            </div>
            {/* Indicador visual tipo semáforo */}
            <div className={`w-4 h-4 rounded-full ${producto.stock > 0 ? 'bg-emerald-500 animate-pulse' : 'bg-red-500'}`}></div>
          </div>

        </div>
      </div>
    </main>
  );
}