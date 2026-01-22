/**
 * ID: ZIP_GEN_003_REV
 * Descripción: Generador dinámico basado en el mapa del Parser.
 */

const btnProcesar = document.getElementById('btn-procesar-txt');

const generarEstructuraDesdeMapa = async () => {
    const input = document.getElementById('input-txt');
    if (!input.files.length) return;

    const lector = new FileReader();
    lector.onload = async (e) => {
        try {
            const mapa = window.parser.obtenerEstructura(e.target.result);
            const zip = new JSZip();
            const root = zip.folder("PROYECTO_GENERADO");

            /**
             * Función recursiva para inyectar carpetas y archivos al ZIP
             */
            const inyectarAlZip = (carpetaZip, items) => {
                items.forEach(item => {
                    if (item.esCarpeta) {
                        const nuevaCarpeta = carpetaZip.folder(item.nombre);
                        inyectarAlZip(nuevaCarpeta, item.hijos);
                    } else {
                        carpetaZip.file(item.nombre, `// Archivo autogenerado: ${item.nombre}\n// Sistema SISOV_PRO`);
                    }
                });
            };

            inyectarAlZip(root, mapa);

            // Generar y descargar
            const blob = await zip.generateAsync({ type: "blob" });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `SISOV_AUTO_${Date.now()}.zip`;
            a.click();

            window.ui.setEstado("!Estructura creada con Exito!", "#27ae60");
            window.ui.cerrarModal();

        } catch (err) {
            window.monitor.error("Fallo en generación: " + err.message);
            window.ui.setEstado("Error de Estructura", "#e74c3c");
        }
    };
    lector.readAsText(input.files[0]);
};

btnProcesar.addEventListener('click', generarEstructuraDesdeMapa);