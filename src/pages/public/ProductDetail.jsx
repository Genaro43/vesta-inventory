import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { supabase } from '../../config/supabaseClient';
import {
  ArrowLeft, Package, Tag, DollarSign, Edit2, Save, X,
  ShoppingCart, QrCode, CheckCircle, Loader2
} from 'lucide-react';
import PrintLabel from '../admin/PrintLabel'; // Ajusta la ruta de PrintLabel

// 1. Importamos el contexto de autenticación
import { useAuth } from '../../context/AuthContext';

export default function ProductDetail() {
  const { id } = useParams();

  // 2. Extraemos el usuario actual del contexto
  const { user } = useAuth();

  const [producto, setProducto] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);
  const [imagenPrincipal, setImagenPrincipal] = useState(0);

  // --- Estados para Edición ---
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({});
  const [categorias, setCategorias] = useState([]);

  // --- Estados para Ventas ---
  const [showSaleModal, setShowSaleModal] = useState(false);
  const [saleData, setSaleData] = useState({ precioVendido: 0, cantidad: 1 });
  const [saleSuccess, setSaleSuccess] = useState(false);
  const [procesandoVenta, setProcesandoVenta] = useState(false); // NUEVO: Para evitar doble clic

  useEffect(() => {
    fetchProducto();
    // Solo cargamos categorías si es admin (optimización)
    if (user) {
      fetchCategorias();
    }
  }, [id, user]);

  const fetchProducto = async () => {
    try {
      setCargando(true);
      const { data, error } = await supabase
        .from('productos')
        .select('*, categorias(nombre)')
        .eq('id', id)
        .single();

      if (error) throw error;
      setProducto(data);
      setEditForm(data);
    } catch (err) {
      console.error("Error al cargar el producto:", err.message);
      setError("No se pudo cargar la información del producto.");
    } finally {
      setCargando(false);
    }
  };

  const fetchCategorias = async () => {
    const { data } = await supabase.from('categorias').select('id, nombre');
    if (data) setCategorias(data);
  };

  // --- Funciones de Edición ---
  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditForm({ ...editForm, [name]: value });
  };

  const handleAttributeChange = (clave, valor) => {
    setEditForm({
      ...editForm,
      atributos_dinamicos: {
        ...editForm.atributos_dinamicos,
        [clave]: valor
      }
    });
  };

  const handleSaveEdit = async () => {
    try {
      const dataToUpdate = {
        nombre: editForm.nombre,
        descripcion: editForm.descripcion,
        precio: parseFloat(editForm.precio),
        stock: parseInt(editForm.stock),
        categoria_id: editForm.categoria_id,
        atributos_dinamicos: editForm.atributos_dinamicos,
      };

      const { error } = await supabase
        .from('productos')
        .update(dataToUpdate)
        .eq('id', id);

      if (error) throw error;

      setIsEditing(false);
      fetchProducto();
    } catch (err) {
      alert("Error al guardar los cambios: " + err.message);
    }
  };

  // --- Funciones de Venta ---
  const openSaleModal = () => {
    setSaleData({ precioVendido: producto.precio, cantidad: 1 });
    setShowSaleModal(true);
    setSaleSuccess(false);
  };

  const handleConfirmSale = async () => {
    try {
      setProcesandoVenta(true); // Bloqueamos el botón
      const nuevoStock = producto.stock - saleData.cantidad;

      if (nuevoStock < 0) {
        alert("No hay suficiente stock para esta venta.");
        setProcesandoVenta(false);
        return;
      }

      // --- MODIFICACIÓN: GUARDAR EN EL HISTORIAL DE VENTAS ---
      // 1. Determinar si hubo negociación y calcular el total
      const fueNegociado = saleData.precioVendido < producto.precio;
      const tipoVenta = fueNegociado ? 'negociado' : 'original';
      const ingresoTotal = saleData.precioVendido * saleData.cantidad;

      // 2. Insertar el registro en la tabla 'ventas'
      const { error: errorVenta } = await supabase
        .from('ventas')
        .insert([
          {
            producto_id: producto.id,
            // Agregamos la cantidad al nombre para saber cuántos se llevaron en ese registro
            nombre_producto: saleData.cantidad > 1 ? `${producto.nombre} (x${saleData.cantidad})` : producto.nombre,
            precio_venta: ingresoTotal,
            tipo_venta: tipoVenta
          }
        ]);

      if (errorVenta) throw errorVenta;

      // 3. Restar el stock de la tabla 'productos'
      const { error: stockError } = await supabase
        .from('productos')
        .update({ stock: nuevoStock })
        .eq('id', id);

      if (stockError) throw stockError;

      // Todo salió bien
      setSaleSuccess(true);
      fetchProducto(); // Recargamos para actualizar el stock en pantalla

      setTimeout(() => {
        setShowSaleModal(false);
        setProcesandoVenta(false);
      }, 2000);

    } catch (err) {
      console.error(err);
      alert("Error al registrar la venta: " + err.message);
      setProcesandoVenta(false);
    }
  };

  // --- Renderizados Condicionales (Cargando / Error) ---
  if (cargando) return <div className="flex justify-center items-center h-screen"><p className="text-xl">Cargando...</p></div>;
  if (error || !producto) return <div className="flex flex-col items-center justify-center h-screen"><p className="text-xl text-red-500 mb-4">{error}</p><Link to="/" className="text-blue-500 hover:underline">Volver al inicio</Link></div>;

  return (
    <div className="max-w-6xl mx-auto p-4 md:p-6 relative">
      <Link to="/" className="inline-flex items-center text-gray-600 hover:text-blue-600 mb-6 transition-colors">
        <ArrowLeft className="w-5 h-5 mr-2" /> Volver al listado
      </Link>

      {/* 3. ENVOLVEMOS LOS CONTROLES PRINCIPALES PARA QUE SOLO SE VEAN SI HAY USUARIO */}
      {user && (
        <div className="flex flex-wrap gap-3 mb-6 justify-end">
          {!isEditing ? (
            <>
              <button onClick={() => setIsEditing(true)} className="flex items-center px-4 py-2 bg-gray-100 text-gray-700 rounded hover:bg-gray-200 transition">
                <Edit2 className="w-4 h-4 mr-2" /> Editar Producto
              </button>

              <PrintLabel producto={producto} />

              <button onClick={openSaleModal} disabled={producto.stock <= 0} className={`flex items-center px-4 py-2 text-white rounded transition ${producto.stock > 0 ? 'bg-blue-600 hover:bg-blue-700' : 'bg-gray-400 cursor-not-allowed'}`}>
                <ShoppingCart className="w-4 h-4 mr-2" /> Registrar Venta
              </button>
            </>
          ) : (
            <>
              <button onClick={() => setIsEditing(false)} className="flex items-center px-4 py-2 bg-red-100 text-red-700 rounded hover:bg-red-200 transition">
                <X className="w-4 h-4 mr-2" /> Cancelar
              </button>
              <button onClick={handleSaveEdit} className="flex items-center px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition">
                <Save className="w-4 h-4 mr-2" /> Guardar Cambios
              </button>
            </>
          )}
        </div>
      )}

      <div className="bg-white rounded-lg shadow-lg overflow-hidden flex flex-col md:flex-row">
        {/* Lado Izquierdo: Galería */}
        <div className="md:w-1/2 p-6 bg-gray-50 border-r border-gray-200">
          {producto.imagenes && producto.imagenes.length > 0 ? (
            <>
              <div className="aspect-square w-full bg-white rounded-lg overflow-hidden border border-gray-200 mb-4 flex items-center justify-center">
                <img src={producto.imagenes[imagenPrincipal]} alt={producto.nombre} className="object-contain w-full h-full" />
              </div>
              <div className="flex gap-2 overflow-x-auto pb-2">
                {producto.imagenes.map((imgUrl, index) => (
                  <button key={index} onClick={() => setImagenPrincipal(index)} className={`flex-shrink-0 w-20 h-20 rounded-md border-2 overflow-hidden ${imagenPrincipal === index ? 'border-blue-500' : 'border-transparent'}`}>
                    <img src={imgUrl} alt={`Miniatura ${index + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </>
          ) : (
            <div className="aspect-square w-full bg-gray-200 rounded-lg flex items-center justify-center"><span className="text-gray-400">Sin imagen</span></div>
          )}
        </div>

        {/* Lado Derecho: Detalles / Edición */}
        <div className="md:w-1/2 p-6 md:p-8 flex flex-col">
          {(!isEditing || !user) ? (
            // --- VISTA DE LECTURA (Visible para todos) ---
            <>
              <div className="mb-2">
                <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-0.5 rounded">
                  {producto.categorias?.nombre || 'Sin categoría'}
                </span>
              </div>
              <h1 className="text-3xl font-bold text-gray-900 mb-4">{producto.nombre}</h1>
              <p className="text-gray-600 mb-6 text-lg">{producto.descripcion}</p>

              <div className="flex items-center gap-6 mb-8 pb-8 border-b border-gray-200">
                <div className="flex items-center text-3xl font-bold text-gray-900">
                  <DollarSign className="w-8 h-8 text-green-600" />{producto.precio}
                </div>
                <div className={`flex items-center px-4 py-2 rounded-full font-medium ${producto.stock > 10 ? 'bg-green-100 text-green-800' : producto.stock > 0 ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800'}`}>
                  <Package className="w-5 h-5 mr-2" />Stock: {producto.stock}
                </div>
              </div>

              {producto.atributos_dinamicos && Object.keys(producto.atributos_dinamicos).length > 0 && (
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center"><Tag className="w-5 h-5 mr-2" />Características</h3>
                  <div className="grid grid-cols-2 gap-4">
                    {Object.entries(producto.atributos_dinamicos).map(([clave, valor]) => (
                      <div key={clave} className="bg-gray-50 p-3 rounded-lg border border-gray-100">
                        <span className="block text-sm text-gray-500 capitalize">{clave}</span>
                        <span className="block font-medium text-gray-900">{valor}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          ) : (
            // --- VISTA DE EDICIÓN (Solo admins que hayan pulsado "Editar") ---
            <div className="flex flex-col gap-4">
              <h2 className="text-2xl font-bold text-gray-800 mb-2">Editando Producto</h2>

              <div>
                <label className="block text-sm font-medium text-gray-700">Nombre</label>
                <input type="text" name="nombre" value={editForm.nombre || ''} onChange={handleEditChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 p-2 border" />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">Categoría</label>
                <select name="categoria_id" value={editForm.categoria_id || ''} onChange={handleEditChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 p-2 border">
                  <option value="">Selecciona una categoría...</option>
                  {categorias.map(cat => (
                    <option key={cat.id} value={cat.id}>{cat.nombre}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">Descripción</label>
                <textarea name="descripcion" rows="3" value={editForm.descripcion || ''} onChange={handleEditChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 p-2 border" />
              </div>

              <div className="flex gap-4">
                <div className="flex-1">
                  <label className="block text-sm font-medium text-gray-700">Precio ($)</label>
                  <input type="number" name="precio" value={editForm.precio || 0} onChange={handleEditChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 p-2 border" />
                </div>
                <div className="flex-1">
                  <label className="block text-sm font-medium text-gray-700">Stock</label>
                  <input type="number" name="stock" value={editForm.stock || 0} onChange={handleEditChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 p-2 border" />
                </div>
              </div>

              {/* Editar Atributos Dinámicos */}
              {editForm.atributos_dinamicos && Object.keys(editForm.atributos_dinamicos).length > 0 && (
                <div className="mt-4 p-4 bg-gray-50 rounded-lg border">
                  <h4 className="font-semibold mb-3 text-gray-700">Atributos de Categoría</h4>
                  <div className="grid grid-cols-2 gap-4">
                    {Object.entries(editForm.atributos_dinamicos).map(([clave, valor]) => (
                      <div key={clave}>
                        <label className="block text-xs font-medium text-gray-500 capitalize">{clave}</label>
                        <input type="text" value={valor} onChange={(e) => handleAttributeChange(clave, e.target.value)} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm text-sm p-2 border" />
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* --- MODAL DE REGISTRO DE VENTA --- */}
      {showSaleModal && user && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg p-6 max-w-sm w-full shadow-2xl relative">

            <button onClick={() => !procesandoVenta && setShowSaleModal(false)} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600">
              <X className="w-5 h-5" />
            </button>

            {saleSuccess ? (
              <div className="text-center py-6">
                <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-gray-900">¡Venta Registrada!</h3>
                <p className="text-gray-500">El stock ha sido actualizado.</p>
              </div>
            ) : (
              <>
                <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                  <ShoppingCart className="w-5 h-5 mr-2 text-blue-600" /> Confirmar Venta
                </h2>

                <div className="mb-4 bg-gray-50 p-3 rounded text-sm text-gray-700 border border-gray-200">
                  <p><strong>Producto:</strong> {producto.nombre}</p>
                  <p><strong>Stock actual:</strong> {producto.stock} unidades</p>
                  <p><strong>Precio base:</strong> ${producto.precio}</p>
                </div>

                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Precio Final (Unidad) $</label>
                  <input
                    type="number"
                    value={saleData.precioVendido}
                    onChange={(e) => setSaleData({ ...saleData, precioVendido: parseFloat(e.target.value) || 0 })}
                    className="w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 p-2 border text-lg"
                    disabled={procesandoVenta}
                  />

                  {/* Lógica para detectar si hubo negociación */}
                  <div className="mt-2 text-sm font-medium">
                    {saleData.precioVendido == producto.precio && (
                      <span className="text-green-600 flex items-center">✓ Se venderá al precio original</span>
                    )}
                    {saleData.precioVendido < producto.precio && (
                      <span className="text-orange-500 flex items-center">
                        ⚠️ Precio negociado (Rebaja de ${(producto.precio - saleData.precioVendido).toFixed(2)})
                      </span>
                    )}
                    {saleData.precioVendido > producto.precio && (
                      <span className="text-blue-500">Precio mayor al original</span>
                    )}
                  </div>
                </div>

                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Cantidad a vender</label>
                  <input
                    type="number"
                    min="1"
                    max={producto.stock}
                    value={saleData.cantidad}
                    onChange={(e) => setSaleData({ ...saleData, cantidad: parseInt(e.target.value) || 1 })}
                    className="w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 p-2 border"
                    disabled={procesandoVenta}
                  />
                </div>

                <button
                  onClick={handleConfirmSale}
                  disabled={procesandoVenta}
                  className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-bold py-3 px-4 rounded transition flex justify-center items-center"
                >
                  {procesandoVenta ? (
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                  ) : (
                    <CheckCircle className="w-5 h-5 mr-2" />
                  )}
                  {procesandoVenta ? 'Procesando...' : 'Confirmar Venta'}
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}