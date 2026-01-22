# ArchXpress - Estructura de Proyectos Automatizada

**ArchXpress** es una herramienta web diseñada para automatizar la creación de jerarquías de archivos y carpetas. Genera instantáneamente un paquete `.ZIP` listo para usar, eliminando la tarea repetitiva de crear directorios uno a uno.

## 🚀 Versiones
Este repositorio contiene la evolución del sistema:
- **v1.1 (Pre-Alpha):** Estructura base estática y motor de compresión.
- **v1.2 (Alpha):** Interfaz mejorada y gestión de estados.
- **v1.3 (Beta):** Sistema de arrastre (Drag & Drop) y Parser de archivos `.txt`.

## 🛠️ Tecnologías
- HTML5 / CSS3 (Diseño responsivo)
- JavaScript Vanilla (Lógica modular)
- [JSZip](https://stuk.github.io/jszip/) (Generación de archivos comprimidos)

## 📦 Instalación y Uso
1. Clona el repositorio: `git clone https://github.com/tu-usuario/ArchXpress.git`
2. Abre `index.html` en tu navegador.
3. Presiona el botón de descarga o arrastra tu estructura personalizada (según versión).

## 📄 Licencia
Este proyecto está bajo la Licencia MIT.

### v1.2 (Alpha) - Dinamismo y Validación
- **Módulo UI:** Control de modales personalizado y sistema de estados por colores.
- **Parser Inicial:** Validación de sintaxis de árbol en archivos de texto.
- **Integración JSZip:** Capacidad de procesar contenido dinámico leído desde un `input`.
- **Feedback Estético:** Logs de consola mejorados y puntos de estado visuales.