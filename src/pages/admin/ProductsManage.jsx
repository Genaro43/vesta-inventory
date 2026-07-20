import { useState, useEffect } from 'react';
import { supabase } from '../../config/supabaseClient'; // Verifica tu ruta
// Se añadió Trash2 para el botón de eliminar característica
import { Upload, Plus, Save, X, CheckCircle, AlertCircle, AlertTriangle, Trash2 } from 'lucide-react';

export default function ProductsManage() {
  const [categorias, setCategorias] = useState([]);

  // 1. Estados para la información básica del producto
  const [formData, setFormData] = useState({
    nombre: '',
    descripcion: '',
    precio: '',
    stock: '',
    categoria_id: ''
  });

  // 2. NUEVO ESTADO: Lista de características estilo Mercado Libre
  const [caracteristicas, setCaracteristicas] = useState([{ clave: '', valor: '' }]);

  // 3. Estado para los archivos de imagen a subir
  const [archivosImagen, setArchivosImagen] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // 4. Estado para las notificaciones estéticas interactivas
  const [notificacion, setNotificacion] = useState({
    mostrar: false,
    mensaje: '',
    tipo: 'success'
  });

  useEffect(() => {
    fetchCategorias();
  }, []);

  async function fetchCategorias() {
    const { data } = await supabase.from('categorias').select('*');
    setCategorias(data || []);
  }

  const mostrarNotificacion = (mensaje, tipo = 'success') => {
    setNotificacion({ mostrar: true, mensaje, tipo });
    setTimeout(() => {
      setNotificacion(prev => ({ ...prev, mostrar: false }));
    }, 4000);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleCategoryChange = (e) => {
    setFormData(prev => ({ ...prev, categoria_id: e.target.value }));
  };

  // --- NUEVAS FUNCIONES PARA MANEJAR CARACTERÍSTICAS ---
  const handleCaracteristicaChange = (index, campo, valor) => {
    const nuevasCaracteristicas = [...caracteristicas];
    nuevasCaracteristicas[index][campo] = valor;
    setCaracteristicas(nuevasCaracteristicas);
  };

  const agregarFilaCaracteristica = () => {
    setCaracteristicas([...caracteristicas, { clave: '', valor: '' }]);
  };

  const eliminarFilaCaracteristica = (index) => {
    const nuevasCaracteristicas = caracteristicas.filter((_, i) => i !== index);
    setCaracteristicas(nuevasCaracteristicas);
  };
  // ------------------------------------------------------

  const handleImageSelection = (e) => {
    setArchivosImagen(Array.from(e.target.files));
  };

  const guardarProducto = async (e) => {
    e.preventDefault();
    if (!formData.categoria_id) {
      mostrarNotificacion("Por favor, selecciona una categoría primero.", "warning");
      return;
    }

    setIsSubmitting(true);

    const { data: sessionData } = await supabase.auth.getSession();
    console.log("Sesión actual:", sessionData.session);

    let imageUrls = [];

    try {
      // PASO 1: Subir cada imagen al Bucket
      for (const file of archivosImagen) {
        const fileExt = file.name.split('.').pop();
        const fileName = `${Date.now()}-${Math.random()}.${fileExt}`;

        const { error: uploadError } = await supabase.storage
          .from('productos-imagenes')
          .upload(fileName, file);

        if (uploadError) throw uploadError;

        const { data: publicUrlData } = supabase.storage
          .from('productos-imagenes')
          .getPublicUrl(fileName);

        imageUrls.push(publicUrlData.publicUrl);
      }

      // PASO 2: Convertir el arreglo de características a un objeto JSON
      const atributosJson = caracteristicas.reduce((acc, curr) => {
        if (curr.clave.trim() !== '' && curr.valor.trim() !== '') {
          acc[curr.clave.trim()] = curr.valor.trim();
        }
        return acc;
      }, {});

      // PASO 3: Guardar en la base de datos
      const { error: insertError } = await supabase
        .from('productos')
        .insert([{
          nombre: formData.nombre,
          descripcion: formData.descripcion,
          precio: parseFloat(formData.precio),
          stock: parseInt(formData.stock),
          categoria_id: formData.categoria_id,
          imagenes: imageUrls,
          atributos_dinamicos: atributosJson // Aquí se envía el JSON limpio
        }]);

      if (insertError) throw insertError;

      mostrarNotificacion("¡Producto guardado y registrado con éxito!", "success");

      // Limpiar formulario tras guardar
      setFormData({ nombre: '', descripcion: '', precio: '', stock: '', categoria_id: '' });
      setCaracteristicas([{ clave: '', valor: '' }]); // Limpiar características
      setArchivosImagen([]);

    } catch (error) {
      console.error(error);
      mostrarNotificacion("Error al guardar el producto: " + error.message, "error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto bg-white p-8 rounded-xl shadow-sm border border-zinc-200 relative">

      {/* --- TOAST / ALERTA FLOTANTE INTERNA Y ESTÉTICA --- */}
      {notificacion.mostrar && (
        <div className={`fixed top-5 right-5 z-50 flex items-center gap-3 px-4 py-3 rounded-lg shadow-xl border text-sm font-medium transition-all duration-300 animate-fade-in
          ${notificacion.tipo === 'success' ? 'bg-emerald-50 text-emerald-900 border-emerald-200' : ''}
          ${notificacion.tipo === 'error' ? 'bg-red-50 text-red-800 border-red-200' : ''}
          ${notificacion.tipo === 'warning' ? 'bg-amber-50 text-amber-800 border-amber-200' : ''}
        `}>
          {notificacion.tipo === 'success' && <CheckCircle className="w-5 h-5 text-emerald-600 flex-shrink-0" />}
          {notificacion.tipo === 'error' && <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0" />}
          {notificacion.tipo === 'warning' && <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0" />}

          <span className="pr-2">{notificacion.mensaje}</span>

          <button
            type="button" // Previene que envíe el formulario por error
            onClick={() => setNotificacion(prev => ({ ...prev, mostrar: false }))}
            className="text-zinc-400 hover:text-zinc-600 transition-colors ml-auto"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      <h2 className="text-2xl font-bold text-zinc-900 mb-6 flex items-center gap-2">
        <Plus className="w-6 h-6 text-emerald-600" /> Crear Nuevo Producto
      </h2>

      <form onSubmit={guardarProducto} className="space-y-6">

        {/* INFORMACIÓN BÁSICA */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="md:col-span-3">
            <label className="block text-sm font-medium text-zinc-700 mb-1">Nombre del producto</label>
            <input required type="text" name="nombre" value={formData.nombre} onChange={handleInputChange} className="w-full border border-zinc-300 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-emerald-500 outline-none" placeholder="Ej. Playera Oversize" />
          </div>

          <div className="md:col-span-3">
            <label className="block text-sm font-medium text-zinc-700 mb-1">Descripción corta o detalles</label>
            <textarea name="descripcion" value={formData.descripcion} onChange={handleInputChange} rows="2" className="w-full border border-zinc-300 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-emerald-500 outline-none resize-none" placeholder="Ej. Tela 100% algodón preencogido, ideal para verano..." />
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-zinc-700 mb-1">Precio ($)</label>
            <input required type="number" step="0.01" name="precio" value={formData.precio} onChange={handleInputChange} className="w-full border border-zinc-300 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-emerald-500 outline-none" placeholder="0.00" />
          </div>
          <div>
            <label className="block text-sm font-medium text-zinc-700 mb-1">Stock Inicial</label>
            <input required type="number" name="stock" value={formData.stock} onChange={handleInputChange} className="w-full border border-zinc-300 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-emerald-500 outline-none" placeholder="0" />
          </div>
        </div>

        <hr className="border-zinc-100" />

        {/* CATEGORÍA Y CARACTERÍSTICAS DINÁMICAS */}
        <div>
          <label className="block text-sm font-medium text-zinc-700 mb-1">Categoría</label>
          <select required name="categoria_id" value={formData.categoria_id} onChange={handleCategoryChange} className="w-full border border-zinc-300 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-emerald-500 outline-none mb-4">
            <option value="">Selecciona una categoría...</option>
            {categorias.map(cat => (
              <option key={cat.id} value={cat.id}>{cat.nombre}</option>
            ))}
          </select>

          {/* CARACTERÍSTICAS DINÁMICAS ESTILO MERCADO LIBRE */}
          <div className="bg-emerald-50 p-4 rounded-lg border border-emerald-100 mt-4">
            <h4 className="text-sm font-semibold text-emerald-800 mb-3">Características Adicionales (Opcional)</h4>

            {caracteristicas.map((caracteristica, index) => (
              <div key={index} className="flex gap-2 mb-2">
                <input
                  type="text"
                  placeholder="Ej. Marca, Voltaje, Talla..."
                  value={caracteristica.clave}
                  onChange={(e) => handleCaracteristicaChange(index, 'clave', e.target.value)}
                  className="flex-1 border border-zinc-300 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-emerald-500 outline-none bg-white"
                />
                <input
                  type="text"
                  placeholder="Ej. Truper, 120V, XL..."
                  value={caracteristica.valor}
                  onChange={(e) => handleCaracteristicaChange(index, 'valor', e.target.value)}
                  className="flex-1 border border-zinc-300 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-emerald-500 outline-none bg-white"
                />
                <button
                  type="button"
                  onClick={() => eliminarFilaCaracteristica(index)}
                  className="p-2 text-red-500 hover:bg-red-100 rounded-md transition-colors"
                  title="Eliminar característica"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            ))}

            <button
              type="button"
              onClick={agregarFilaCaracteristica}
              className="mt-2 text-sm text-emerald-700 font-medium hover:text-emerald-800 flex items-center gap-1"
            >
              <Plus size={16} /> Agregar otra característica
            </button>
          </div>
        </div>

        <hr className="border-zinc-100" />

        {/* SUBIDA DE IMÁGENES */}
        <div>
          <label className="block text-sm font-medium text-zinc-700 mb-1 flex items-center gap-2">
            <Upload className="w-4 h-4" /> Subir Imágenes
          </label>
          <input
            type="file"
            multiple
            accept="image/*"
            onChange={handleImageSelection}
            className="w-full border border-zinc-300 rounded-md px-3 py-2 text-sm text-zinc-600 file:mr-4 file:py-1 file:px-3 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-emerald-50 file:text-emerald-700 hover:file:bg-emerald-100"
          />
          {archivosImagen.length > 0 && (
            <p className="text-xs text-zinc-500 mt-2">{archivosImagen.length} imagen(es) seleccionada(s)</p>
          )}
        </div>

        {/* BOTÓN DE GUARDAR */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full flex justify-center items-center gap-2 bg-emerald-600 text-white py-3 rounded-md hover:bg-emerald-700 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting ? 'Guardando producto y subiendo fotos...' : <><Save className="w-5 h-5" /> Guardar Producto Completo</>}
        </button>

      </form>
    </div>
  );
}