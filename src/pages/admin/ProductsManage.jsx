import { useState } from 'react';
import { Plus, Edit, Trash2, Search, X, Image as ImageIcon } from 'lucide-react';

export default function ProductsManage() {
  // Datos simulados para las categorías (las que creamos en el paso anterior)
  const categoriasDisponibles = [
    { id: 1, nombre: 'Electrónica', atributos: ['Marca', 'Garantía', 'Voltaje'] },
    { id: 2, nombre: 'Ropa', atributos: ['Talla', 'Color', 'Material'] }
  ];

  // Estado para la lista de productos
  const [productos, setProductos] = useState([
    { id: 1, nombre: 'Laptop HP Pavilion 15"', precio: 12500, stock: 5, categoria: 'Electrónica' },
    { id: 2, nombre: 'Tenis Deportivos Running', precio: 2300, stock: 0, categoria: 'Ropa' }
  ]);

  // Estados para el formulario
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState(null);
  
  // Estado para guardar los datos del nuevo producto
  const [formData, setFormData] = useState({
    nombre: '', descripcion: '', precio: '', stock: '', atributos: {}
  });

  // Manejar el cambio de categoría en el formulario
  const handleCategoriaChange = (e) => {
    const catId = parseInt(e.target.value);
    const cat = categoriasDisponibles.find(c => c.id === catId);
    setCategoriaSeleccionada(cat);
    // Reiniciamos los atributos si cambia de categoría
    setFormData({ ...formData, atributos: {} });
  };

  // Manejar el cambio de los atributos dinámicos
  const handleAtributoChange = (atributo, valor) => {
    setFormData({
      ...formData,
      atributos: { ...formData.atributos, [atributo]: valor }
    });
  };

  // Guardar producto simulado
  const guardarProducto = (e) => {
    e.preventDefault();
    const nuevoProducto = {
      id: Date.now(),
      nombre: formData.nombre,
      precio: formData.precio,
      stock: formData.stock,
      categoria: categoriaSeleccionada ? categoriaSeleccionada.nombre : 'Sin Categoría'
    };
    setProductos([nuevoProducto, ...productos]);
    setMostrarFormulario(false);
    setFormData({ nombre: '', descripcion: '', precio: '', stock: '', atributos: {} });
    setCategoriaSeleccionada(null);
  };

  return (
    <div className="relative">
      {/* CABECERA */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h2 className="text-3xl font-bold text-zinc-900">Catálogo de Productos</h2>
          <p className="text-zinc-500 mt-1 text-sm">Agrega, edita y gestiona tu inventario.</p>
        </div>
        <button 
          onClick={() => setMostrarFormulario(true)}
          className="flex items-center justify-center gap-2 bg-emerald-600 text-white px-4 py-2 rounded-md font-medium hover:bg-emerald-700 transition-colors"
        >
          <Plus className="w-5 h-5" />
          Nuevo Producto
        </button>
      </div>

      {/* BARRA DE BÚSQUEDA (Visual) */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-zinc-200 mb-6 flex gap-4">
        <div className="flex-1 flex items-center bg-zinc-50 border border-zinc-200 rounded-md px-3 py-2 focus-within:ring-2 focus-within:ring-emerald-500">
          <Search className="text-zinc-400 w-5 h-5 mr-2" />
          <input type="text" placeholder="Buscar por nombre, código o categoría..." className="w-full bg-transparent outline-none text-sm text-zinc-700" />
        </div>
      </div>

      {/* TABLA DE PRODUCTOS (READ & DELETE) */}
      <div className="bg-white rounded-xl shadow-sm border border-zinc-200 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-zinc-50 border-b border-zinc-200 text-sm">
              <th className="px-6 py-4 font-semibold text-zinc-700">Producto</th>
              <th className="px-6 py-4 font-semibold text-zinc-700">Categoría</th>
              <th className="px-6 py-4 font-semibold text-zinc-700">Precio</th>
              <th className="px-6 py-4 font-semibold text-zinc-700">Stock</th>
              <th className="px-6 py-4 font-semibold text-zinc-700 text-right">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {productos.map((prod) => (
              <tr key={prod.id} className="border-b border-zinc-100 hover:bg-zinc-50 transition-colors">
                <td className="px-6 py-4 font-medium text-zinc-900">{prod.nombre}</td>
                <td className="px-6 py-4 text-sm text-zinc-600">{prod.categoria}</td>
                <td className="px-6 py-4 text-sm font-semibold text-emerald-600">${prod.precio}</td>
                <td className="px-6 py-4">
                  <span className={`text-xs font-semibold px-2 py-1 rounded-sm ${prod.stock > 0 ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'}`}>
                    {prod.stock > 0 ? `${prod.stock} un.` : 'Agotado'}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <button className="text-zinc-400 hover:text-blue-500 transition-colors p-2" title="Editar">
                    <Edit className="w-4 h-4" />
                  </button>
                  <button 
                    onClick={() => setProductos(productos.filter(p => p.id !== prod.id))}
                    className="text-zinc-400 hover:text-red-500 transition-colors p-2" title="Eliminar"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* FORMULARIO LATERAL (CREATE / UPDATE) */}
      {mostrarFormulario && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-sm">
          <div className="bg-white w-full max-w-md h-full shadow-2xl flex flex-col overflow-hidden animate-in slide-in-from-right">
            
            <div className="px-6 py-4 border-b border-zinc-200 flex items-center justify-between bg-zinc-50">
              <h3 className="text-lg font-bold text-zinc-900">Crear Nuevo Producto</h3>
              <button onClick={() => setMostrarFormulario(false)} className="text-zinc-400 hover:text-zinc-900">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 flex-1 overflow-y-auto">
              <form id="productForm" onSubmit={guardarProducto} className="space-y-5">
                
                {/* Zona de Imagen Simulada */}
                <div>
                  <label className="block text-sm font-medium text-zinc-700 mb-1">Fotografía</label>
                  <div className="border-2 border-dashed border-zinc-300 rounded-lg p-6 flex flex-col items-center justify-center text-zinc-500 hover:border-emerald-500 hover:text-emerald-600 transition-colors cursor-pointer bg-zinc-50">
                    <ImageIcon className="w-8 h-8 mb-2" />
                    <span className="text-sm">Haz clic para subir una imagen</span>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-zinc-700 mb-1">Nombre del producto *</label>
                  <input required type="text" value={formData.nombre} onChange={e => setFormData({...formData, nombre: e.target.value})} className="w-full border border-zinc-300 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-emerald-500" />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-zinc-700 mb-1">Precio *</label>
                    <input required type="number" value={formData.precio} onChange={e => setFormData({...formData, precio: e.target.value})} className="w-full border border-zinc-300 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-emerald-500" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-zinc-700 mb-1">Stock Inicial *</label>
                    <input required type="number" value={formData.stock} onChange={e => setFormData({...formData, stock: e.target.value})} className="w-full border border-zinc-300 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-emerald-500" />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-zinc-700 mb-1">Categoría *</label>
                  <select required onChange={handleCategoriaChange} className="w-full border border-zinc-300 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-emerald-500 bg-white">
                    <option value="">Selecciona una categoría</option>
                    {categoriasDisponibles.map(cat => (
                      <option key={cat.id} value={cat.id}>{cat.nombre}</option>
                    ))}
                  </select>
                </div>

                {/* ATRIBUTOS DINÁMICOS */}
                {categoriaSeleccionada && categoriaSeleccionada.atributos.length > 0 && (
                  <div className="p-4 bg-emerald-50 border border-emerald-100 rounded-lg space-y-3">
                    <h4 className="text-xs font-semibold text-emerald-800 uppercase tracking-wide">Especificaciones de {categoriaSeleccionada.nombre}</h4>
                    {categoriaSeleccionada.atributos.map((attr, idx) => (
                      <div key={idx}>
                        <label className="block text-sm font-medium text-zinc-700 mb-1">{attr}</label>
                        <input 
                          type="text" 
                          onChange={(e) => handleAtributoChange(attr, e.target.value)}
                          className="w-full border border-emerald-200 rounded-md px-3 py-1.5 text-sm focus:ring-2 focus:ring-emerald-500" 
                        />
                      </div>
                    ))}
                  </div>
                )}

                <div>
                  <label className="block text-sm font-medium text-zinc-700 mb-1">Descripción corta</label>
                  <textarea rows="3" value={formData.descripcion} onChange={e => setFormData({...formData, descripcion: e.target.value})} className="w-full border border-zinc-300 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-emerald-500"></textarea>
                </div>

              </form>
            </div>

            <div className="p-4 border-t border-zinc-200 bg-zinc-50 flex justify-end gap-3">
              <button type="button" onClick={() => setMostrarFormulario(false)} className="px-4 py-2 text-sm font-medium text-zinc-600 hover:text-zinc-900">Cancelar</button>
              <button type="submit" form="productForm" className="px-4 py-2 bg-emerald-600 text-white rounded-md text-sm font-medium hover:bg-emerald-700">Guardar Producto</button>
            </div>
            
          </div>
        </div>
      )}

    </div>
  );
}