/**
 * ID: MASTER_LOADER_001_REV
 * Descripción: Inicializador maestro con espera de DOM.
 */
import './sistema_monitor.js';

document.addEventListener('DOMContentLoaded', async () => {
    // Cargamos los módulos una vez que el HTML es seguro de tocar
    await import('./ui_manager.js');
    await import('./parser_manager.js');
    await import('./generador_zip.js');

    if (window.monitor) {
        window.monitor.success("SISOV_PRO: Todos los nodos del DOM vinculados.");
    }
});
