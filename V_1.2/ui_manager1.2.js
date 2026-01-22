/**
 * ID: UI_MANAGER_004
 * Descripción: Control de modales y feedback visual.
 */
const ui = {
    modal: document.getElementById('modal-subida'),
    feedback: document.getElementById('ui-feedback'),
    
    abrirModal: () => {
        ui.modal.style.display = 'flex';
        monitor.info("Modal de subida abierto.");
    },
    
    cerrarModal: () => {
        ui.modal.style.display = 'none';
        document.getElementById('input-txt').value = ''; // Limpiar input
    },
    
    setEstado: (msg, color) => {
        ui.feedback.innerHTML = `<span class="status-dot" style="background:${color}"></span> <small>${msg}</small>`;
    }
};

document.getElementById('btn-abrir-subida').addEventListener('click', ui.abrirModal);
document.getElementById('btn-cerrar-modal').addEventListener('click', ui.cerrarModal);