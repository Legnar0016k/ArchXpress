/**
 * ID: ZIP_GEN_003
 * Descripción: Genera un archivo ZIP con la estructura SISOV_PRO.
 * Documentación: Utiliza JSZip para empaquetado recursivo.
 */

const btnDescargar = document.getElementById('btn-descargar');
const statusMsg = document.getElementById('status-msg');

const estructuraProyecto = {
    "core": ["state-manager.js", "auth-manager.js", "rate-manager.js", "config-manager.js"],
    "modules": {
        "products": ["product-service.js", "product-ui.js", "product-validator.js"],
        "cart": ["cart-service.js", "cart-ui.js", "cart-validator.js"],
        "inventory": ["inventory-service.js", "inventory-ui.js", "stock-manager.js"],
        "sales": ["sales-service.js", "sales-ui.js", "pdf-generator.js"],
        "reports": ["report-service.js", "report-ui.js", "export-manager.js"]
    },
    "ui": ["modal-manager.js", "toast-manager.js", "tab-manager.js", "scanner-manager.js"],
    "utils": ["validators.js", "formatters.js", "debouncer.js", "error-handler.js"],
    "app.js": "" // Archivo en la raíz
};

const descargarEstructura = async () => {
    const confirmar = confirm("¿Desea descargar la estructura de carpetas SISOV_PRO en un archivo .zip?");
    
    if (!confirmar) {
        monitor.warn("Descarga cancelada por el usuario.");
        return;
    }

    try {
        statusMsg.innerText = "Generando paquete ZIP...";
        monitor.info("Iniciando compresión de archivos...");
        
        const zip = new JSZip();
        const root = zip.folder("SISOV_PRO");

        // Función para construir el ZIP recursivamente
        const construirZip = (carpetaZip, objetoEstructura) => {
            for (const clave in objetoEstructura) {
                const contenido = objetoEstructura[clave];

                if (Array.isArray(contenido)) {
                    // Es una carpeta con una lista de archivos
                    const subFolder = carpetaZip.folder(clave);
                    contenido.forEach(archivo => {
                        subFolder.file(archivo, `// Archivo: ${archivo}\n// Generado para SISOV_PRO`);
                    });
                } else if (typeof contenido === 'object') {
                    // Es una subcarpeta (como 'modules')
                    const subFolder = carpetaZip.folder(clave);
                    construirZip(subFolder, contenido);
                } else {
                    // Es un archivo suelto (como app.js)
                    carpetaZip.file(clave, `// Archivo: ${clave}\n// Punto de entrada`);
                }
            }
        };

        construirZip(root, estructuraProyecto);

        // Generar el blob y descargar
        const content = await zip.generateAsync({ type: "blob" });
        const link = document.createElement("a");
        link.href = URL.createObjectURL(content);
        link.download = "SISOV_PRO_Estructura.zip";
        
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        monitor.success("Archivo ZIP generado y descargado con éxito.");
        statusMsg.innerText = "¡Descarga completada!";

    } catch (err) {
        monitor.error(`Error al generar el ZIP: ${err.message}`);
        statusMsg.innerText = "Error en la generación del ZIP.";
    }
};

btnDescargar.addEventListener('click', descargarEstructura);