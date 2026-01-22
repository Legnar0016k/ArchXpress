/**
 * ID: ZIP_GEN_003
 * Descripción: Integración de JSZip con carga de archivos externos.
 */

const btnProcesar = document.getElementById('btn-procesar-txt');

const procesarArchivoTXT = async () => {
    const fileInput = document.getElementById('input-txt');
    const file = fileInput.files[0];

    if (!file) {
        monitor.warn("No se seleccionó ningún archivo.");
        return;
    }

    const lector = new FileReader();
    lector.onload = async (e) => {
        try {
            const contenido = e.target.result;
            // Validar estructura
            parser.validarYConvertir(contenido);
            
            ui.setEstado("Generando ZIP...", "#f1c40f");
            
            // Crear ZIP (Estructura simplificada basada en el éxito del parseo)
            const zip = new JSZip();
            const folder = zip.folder("SISOV_PRO_PERSONALIZADO");
            
            // Simulamos la creación basada en el archivo subido
            folder.file("leeme.txt", "Estructura generada desde archivo externo:\n\n" + contenido);
            
            const blob = await zip.generateAsync({ type: "blob" });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = "SISOV_PERSONALIZADO.zip";
            a.click();

            monitor.success("ZIP personalizado creado.");
            ui.setEstado("Descarga Exitosa", "#2ecc71");
            ui.cerrarModal();

        } catch (error) {
            monitor.error(error.message);
            ui.setEstado("Error de Estructura", "#e74c3c");
            alert("Error: " + error.message);
        }
    };
    lector.readAsText(file);
};

btnProcesar.addEventListener('click', procesarArchivoTXT);