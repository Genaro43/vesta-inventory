# Vesta Inventory

Vesta Inventory es una aplicación web desarrollada con React. Su funcionamiento se asimila a un punto de venta, pero con mejoras específicas para la gestión y consulta de inventario. Está diseñada para separar la experiencia entre dos tipos de usuarios: vendedores (administradores) y compradores (solo lectura).

## 🌟 Características Principales

### 🔐 Vendedores (Administradores)
* **Autenticación:** Acceso protegido mediante usuario y contraseña.
* **Gestión de Categorías y Atributos:** Capacidad de agregar categorías y definir atributos dinámicos (como talla, marca o color) para cada una.
* **Gestión de Productos (CRUD):** Permite agregar nuevos productos vinculados a una categoría, editar su información y eliminarlos.
* **Gestión de Imágenes:** Capacidad de subir una o varias imágenes por producto.
* **Impresión de Etiquetas:** Generación de etiquetas con información del producto preparadas para enviarse a una impresora térmica.

### 👁️ Compradores (Solo Lectura)
* **Catálogo de Productos:** Vista general tipo cuadrícula donde pueden ver los productos disponibles.
* **Búsqueda y Filtros:** Búsqueda por nombre y filtrado por categorías y atributos dinámicos.
* **Visualización de Stock y Detalles:** Consulta del stock en tiempo real, descripciones y fotografías en una vista de producto individual, sin carrito de compras ni pasarela de pagos.
* **Diseño Responsivo:** Interfaz adaptable mediante flexbox y grid para funcionar tanto en dispositivos móviles como de escritorio.

---

## 🛠️ Stack Tecnológico

### Frontend
* **Framework:** React inicializado con Vite.
* **Diseño y Estilos:** Tailwind CSS (versión 3).
* **Componentes UI:** shadcn/ui para elementos accesibles y modernos.
* **Iconografía:** Lucide React para los íconos de la interfaz.
* **Enrutamiento:** React Router para el manejo de vistas públicas y administrativas.
* **Tema Visual:** Estilo "Minimalismo Premium" con fondos claros (zinc-100), barras oscuras (zinc-900) y acentos visuales en verde esmeralda.

### Backend (BaaS)
* **Plataforma:** Supabase.
* **Base de Datos:** PostgreSQL para manejar esquemas relacionales y estructuras flexibles.
* **Autenticación:** Supabase Auth integrado para la seguridad del panel administrativo.
* **Almacenamiento:** Supabase Storage configurado como *Public bucket* para alojar las fotografías del catálogo.

---

## 🗄️ Esquema de Base de Datos

El proyecto utiliza un modelo relacional en PostgreSQL apoyado en tipos de datos JSON para flexibilidad. Las tablas principales son:

**Tabla `categorias`**
* `id` (UUID, Primary Key).
* `nombre` (Text).
* `created_at` (Timestamp).

**Tabla `productos`**
* `id` (UUID, Primary Key).
* `nombre` (Text).
* `descripcion` (Text).
* `precio` (Numeric/Decimal).
* `stock` (Integer).
* `imagenes` (Array de Text) - Almacena las URLs de las fotos subidas a Supabase Storage.
* `categoria_id` (UUID, Foreign Key) - Relación con la tabla `categorias`.
* `atributos_dinamicos` (JSONB) - Almacena información flexible según la categoría (ej. `{"talla": "M", "color": "Rojo"}`).

