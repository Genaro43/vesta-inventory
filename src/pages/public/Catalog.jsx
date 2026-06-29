import { Link } from 'react-router-dom';
// Datos de prueba temporales (Mock Data)
const productosMock = [
  { id: 1, nombre: "Laptop HP Pavilion 15 pulgadas, 8GB RAM", precio: 12500, stock: 5 },
  { id: 2, nombre: "Tenis Deportivos Running Unisex", precio: 2300, stock: 0 },
  { id: 3, nombre: "Monitor Samsung 24' Full HD", precio: 3200, stock: 12 },
  { id: 4, nombre: "Teclado Mecánico Inalámbrico", precio: 1500, stock: 3 },
  { id: 5, nombre: "Smartphone 128GB Cámara 50MP", precio: 8400, stock: 8 },
];

export default function Catalog() {
  return (
    <main className="max-w-7xl mx-auto p-4 py-8">
      <h2 className="text-xl font-light mb-6 text-gray-800">Descubre nuestro inventario</h2>
      
      {/* Cuadrícula de tarjetas */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {productosMock.map((prod) => (
            <Link 
      to={`/producto/${prod.id}`} 
      key={prod.id} 
      className="bg-white rounded-md shadow-sm hover:shadow-lg transition-shadow overflow-hidden flex flex-col cursor-pointer border border-transparent hover:border-zinc-300"
    >
          <div key={prod.id} className="bg-white rounded-md shadow-sm hover:shadow-lg transition-shadow overflow-hidden flex flex-col cursor-pointer border border-transparent hover:border-gray-200">
            
            {/* Espacio para la foto */}
            <div className="h-48 bg-gray-100 flex items-center justify-center border-b border-gray-100">
              <span className="text-gray-400 text-sm">Foto del Producto</span>
            </div>
            
            {/* Información del producto */}
            <div className="p-4 flex flex-col flex-grow">
              <h3 className="text-2xl font-semibold text-emerald-600">${prod.precio}</h3>
              <p className="text-sm text-gray-500 mt-1 line-clamp-2">{prod.nombre}</p>
              
              {/* Etiqueta de Stock */}
              <div className="mt-auto pt-4">
                <span className={`text-xs font-semibold px-2 py-1 rounded-sm ${prod.stock > 0 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                  {prod.stock > 0 ? `Stock: ${prod.stock} disponibles` : 'Agotado'}
                </span>
              </div>
            </div>
            
          </div>
          </Link>
        ))}
      </div>
    </main>
  );
}