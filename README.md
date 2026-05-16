## 📖 Guía de Uso de la Aplicación

SwipeCars funciona como una aplicación web progresiva y responsiva. A continuación se detallan las instrucciones para interactuar con cada una de las 5 vistas principales integradas en la barra de navegación fija inferior.

---

### 1. Vista de Inicio (Mecánica de Swipe estilo Tinder)
Es la pantalla principal de la aplicación donde se sugieren los vehículos disponibles en el catálogo.
* **Deslizar con el mouse o pantalla táctil:** * Arrastra la tarjeta hacia la **derecha** para dar **Match** (se mostrará un indicador morado de "LIKE").
  * Arrastra la tarjeta hacia la **izquierda** para **Descartar** el auto (se mostrará un indicador rojo de "NOPE").
* **Botones de Acción:** Si prefieres no deslizar, puedes usar la barra de botones inferior:
  * ❌ **Botón Izquierdo (X):** Descarta el auto actual de forma inmediata.
  * ↩️ **Botón Central (Flecha):** Deshace la última acción realizada (permite recuperar un auto descartado o revertir un match accidental).
  * 💜 **Botón Derecho (Corazón):** Genera un Match directo con el vehículo.
* **Detalle Expandido:** Haz un solo clic o toque rápido sobre cualquier tarjeta para abrir un modal flotante con la ficha técnica completa, descripción detallada y datos de contacto del vendedor.

---

### 2. Vista de Explorar (Búsqueda y Filtros Avanzados)
Diseñada para localizar vehículos específicos dentro del catálogo global dinámico.
* **Barra de Búsqueda:** Escribe palabras clave en tiempo real (marca o modelo). Cuenta con un sistema de *debounce* para optimizar el rendimiento y no saturar el navegador mientras escribes.
* **Panel de Filtros:** Puedes segmentar los resultados combinando criterios como:
  * Selección de Marca.
  * Año mínimo de fabricación.
  * Rangos de precio personalizado (Mínimo y Máximo).
  * Kilometraje máximo permitido.
* **Acciones:** Presiona **"Aplicar Filtros"** para actualizar la grilla de resultados segura, o **"Limpiar Filtros"** para restablecer los valores por defecto.

---

### 3. Vista de Publicar (Formulario de Carga Seguro)
Permite incorporar tus propios vehículos al ecosistema de la aplicación para que aparezcan en el stack de cartas principal.
* **Subir Imagen:** Presiona el recuadro superior con el ícono de la fotografía. Se abrirá el explorador de archivos de tu dispositivo. Selecciona una imagen real; el sistema utilizará un lector asíncrono (`FileReader`) para previsualizarla y guardarla localmente.
* **Selección de Marca Dinámica:** * Elige una marca predefinida de la lista desplegable.
  * Si la marca de tu auto no figura en la lista, selecciona la opción **"Otra"**. Automáticamente se desplegará un campo de texto obligatorio para que escribas la marca manualmente (ej: *Porsche*, *Subaru*). El sistema procesará este campo de forma limpia para los títulos.
* **Validación Estricta:** Completa los campos obligatorios (Modelo, Año, Kilometraje, Precio y Contacto). Si ingresas datos inválidos, caracteres extraños en el modelo o un formato erróneo de contacto, un mensaje de advertencia flotante (*Toast*) te indicará el error exacto basado en el motor de Expresiones Regulares del sistema.

---

### 4. Vista de Mensajes (Conversaciones Activas)
Espacio centralizado para gestionar el interés por los autos con los que has conectado.
* Cada vez que logras un **Match** en la pantalla de inicio, el vehículo se añade automáticamente a esta sección.
* La vista genera una lista ordenada con la foto del vehículo, el título oficial y el método de contacto directo (teléfono o correo electrónico) provisto por el dueño para iniciar la negociación de compra/venta.

---

### 5. Vista de Perfil (Administración del Estado)
Tu centro de control personal y de analíticas dentro de la aplicación.
* **Panel de Estadísticas:** Muestra en tiempo real el conteo de autos que has publicado y la cantidad de matches acumulados.
* **Pestaña "Mis Autos":** Despliega una cuadrícula con los vehículos que has subido mediante el formulario. Cada tarjeta incluye un botón flotante con el ícono de eliminar (🗑️) para dar de baja tu publicación de manera segura.
* **Pestaña "Matches":** Muestra la colección de autos que te han gustado.
* **Reset de Memoria:** Al final de la pestaña de Matches encontrarás el botón **"Resetear todos los matches"**. Al presionarlo y confirmar la acción, se limpiará el historial de la memoria del navegador, permitiendo volver a visualizar todo el catálogo de autos en la pantalla de inicio desde cero.

---

### 💾 Persistencia de Datos
No te preocupes por cerrar la pestaña o recargar el navegador. Toda la información del catálogo modificado, tus publicaciones, los descartes y tus matches actuales se sincronizan automáticamente con el **LocalStorage** del navegador, garantizando una experiencia 100% persistente y funcional.
