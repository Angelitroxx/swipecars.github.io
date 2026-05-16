# Informe de Uso de Inteligencia Artificial (IA)

- **Nombre del Proyecto:** SwipeCars — Compra y Vende Autos
- **Alumno:** Ángel Albornoz
- **Institución:** INACAP
- **Fecha:** 17 de Mayo de 2026

---

## 1.Prompt Utilizado

1. **Prompt base del proyecto:**
   crea una app senior de compra y venta de auto con mecánica de swipe estilo Tinder, como si fueras un programador , se llamara "swipecars", Codéala en HTML5, CSS3 y JavaScript Vanilla, utiliza una paleta de colores atractiva y cómoda para el usuario, aplicando buenas prácticas de UI y UX con animaciones de salida al deslizar. En la parte inferior incluirás una barra de navegación fija con cinco vistas funcionales: inicio, búsqueda con filtros, publicar, mensajes y perfil. En el inicio, la app sugerirá publicaciones mostrando la imagen del auto, nombre, precio y kilometraje, donde deslizar a la derecha (o usar botones) será match y a la izquierda descartar. La vista de publicación permitirá al usuario subir sus propios autos para que aparezcan en el catálogo, y la vista de perfil mostrará tanto los autos publicados como la lista de matches actuales, incluyendo un botón funcional para resetear todos los matches. Toda la información, el catálogo dinámico y los matches deben persistir obligatoriamente utilizando LocalStorage para que la app sea 100% funcional al recargar el navegador. Entrega el código limpio y completo en sus respectivos archivos.

## este prompt fue usado para crear la base del proyecto

## 2. Áreas donde se Aplicó la IA

La asistencia de la Inteligencia Artificial se concentró en ejes fundamentales para elevar la robustez de la aplicación web:

### A. Identificación de Vulnerabilidades y Seguridad (Blindaje XSS)

- **Problema:** El código original utilizaba propiedades dinámicas `innerHTML` vinculadas a variables ingresadas por el usuario (en las vistas de Swipe, Perfil y Mensajería). Esto representaba una vulnerabilidad crítica ante ataques de _Cross-Site Scripting_ (XSS).
- **Solución Asistida:** Se implementó una refactorización guiada para sustituir los bloques reactivos peligrosos por la manipulación nativa del DOM mediante `document.createElement()`, aplicando técnicas seguras de inyección de texto como `.textContent` y `.className`. Además, se refinó una función modular de sanitización para filtrar caracteres especiales antes de almacenar la información en bases temporales.

### B. Validaciones Avanzadas mediante Expresiones Regulares (Regex)

- **Problema:** El formulario de publicación de vehículos carecía de filtros restrictivos que garantizaran la coherencia de datos complejos como correos electrónicos, números telefónicos con códigos locales chilenos o rangos de precios lógicos.
- **Solución Asistida:** La IA colaboró en la creación y el testeo de patrones lógicos en Expresiones Regulares (`/^[^\s@]+@[^\s@]+\.[^\s@]+$/` y `/^(\+?56)?\s?9\s?[0-9]{8}$/`), construyendo un motor modular de validación capaz de retornar un array detallado de errores y desplegarlos en la interfaz mediante componentes reactivos (_Toasts_).

### D. Optimización de Rendimiento Web y Recursos Locales

- **Problema:** El uso de URLs externas (Unsplash) para el catálogo por defecto generaba latencia, dependía de la conectividad a internet de los servidores y causaba fallos intermitentes de carga (_broken links_).
- **Solución Asistida:** Se migró el catálogo de datos hacia rutas estáticas estructuradas (`./img/`). Se optimizaron las imágenes al formato estándar web moderno **`.webp`**, asegurando alta compresión sin pérdida visual (mejorando las métricas de carga en Lighthouse) y se modificó la clave semántica de persistencia en `LocalStorage` (`sc_catalogue_v2`) para forzar la actualización limpia de la caché del navegador.

---

## 3. Conclusión

El uso de Inteligencia Artificial en el desarrollo de **SwipeCars** se consolidó como un acelerador de aprendizaje y calidad técnica. El producto final demuestra que la IA, utilizada con ética, criterio y una sólida base de conocimientos técnicos por parte del programador, permite desarrollar software que cumple con los más altos estándares de rendimiento, escalabilidad, UX y ciberseguridad requeridos en la formación técnico-profesional superior.
