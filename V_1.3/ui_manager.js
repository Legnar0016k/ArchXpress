/**
 * ID: UI_MANAGER_004_REV_FINAL
 * Descripción: Gestión integral de UI con reseteo automático de estados y validación de DropZone.
 * Documentación: Integra temporizadores de feedback y lógica de arrastre de archivos.
 */

const inicializarUI = () => {
    // Referencias al DOM
    const dropZoneElement = document.getElementById("drop-zone-container");
    const inputElement = document.getElementById("input-txt");
    const btnAbrir = document.getElementById('btn-abrir-subida');
    const btnCerrar = document.getElementById('btn-cerrar-modal');
    const modal = document.getElementById('modal-subida');
    const promptElement = dropZoneElement?.querySelector(".drop-zone__prompt");

    // Guardrail: Evitar ejecución si el DOM no está listo
    if (!dropZoneElement || !btnAbrir || !inputElement || !modal) return;

    /**
     * Objeto Global de Interfaz
     */
    window.ui = {
        modal: modal,
        feedback: document.getElementById('ui-feedback'),

        abrirModal: () => {
            window.ui.resetDropZone();
            modal.style.display = 'flex';
            window.monitor.info("UI: Modal de subida desplegado.");
        },

        cerrarModal: () => {
            modal.style.display = 'none';
            inputElement.value = '';
            window.ui.resetDropZone();
        },

        /**
         * Actualiza el indicador visual y el texto del sistema.
         * Implementa un temporizador automático para estados de éxito o error.
         */
        setEstado: (msg, color) => {
            const dot = document.querySelector('.status-dot');
            const textElement = document.querySelector('#ui-feedback small');
            
            if (dot) dot.style.backgroundColor = color;
            if (textElement) textElement.textContent = msg;

            // Disparadores estéticos en consola según el estándar
            if (color === "#e74c3c") window.monitor.error(msg);
            else if (color === "#27ae60") window.monitor.success(msg);
            else window.monitor.info(msg);

            // Retorno automático al estado "En espera" tras 4 segundos
            if (color === "#27ae60" || color === "#e74c3c") {
                setTimeout(() => {
                    window.ui.resetEstadoADefault();
                }, 4000);
            }
        },

        resetEstadoADefault: () => {
            const dot = document.querySelector('.status-dot');
            const textElement = document.querySelector('#ui-feedback small');
            
            if (dot) dot.style.backgroundColor = "#bdc3c7"; // Gris original
            if (textElement) textElement.textContent = "Sistema en espera...";
        },

        resetDropZone: () => {
            if (promptElement) {
                promptElement.textContent = "Suelte o presione para subir el archivo .txt aquí";
                promptElement.style.color = "#7f8c8d";
            }
            dropZoneElement.style.borderColor = "#bdc3c7";
            dropZoneElement.style.backgroundColor = "#fdfdfd";
        }
    };

    /**
     * --- Listeners de Eventos ---
     */

    // Control de Apertura/Cierre
    btnAbrir.addEventListener('click', window.ui.abrirModal);
    btnCerrar.addEventListener('click', window.ui.cerrarModal);

    // Activación del input oculto al hacer clic en la zona
    dropZoneElement.addEventListener("click", () => inputElement.click());

    // Validación visual inmediata al seleccionar o soltar archivo
    inputElement.addEventListener("change", () => {
        if (inputElement.files.length) {
            const file = inputElement.files[0];
            if (file.name.toLowerCase().endsWith(".txt")) {
                promptElement.textContent = `✔ Archivo listo: ${file.name}`;
                promptElement.style.color = "#27ae60";
                dropZoneElement.style.borderColor = "#27ae60";
                dropZoneElement.style.backgroundColor = "#f0fff4";
                window.ui.setEstado("Archivo TXT cargado correctamente.", "#27ae60");
            } else {
                promptElement.textContent = "✖ Error: Suba un archivo .txt";
                promptElement.style.color = "#e74c3c";
                dropZoneElement.style.borderColor = "#e74c3c";
                dropZoneElement.style.backgroundColor = "#fdf2f2";
                window.ui.setEstado("Formato de archivo inválido.", "#e74c3c");
                inputElement.value = ''; // Limpiar archivo incorrecto
            }
        }
    });

    /**
     * Lógica Avanzada de Drag & Drop
     */
    ["dragover", "dragleave"].forEach(type => {
        dropZoneElement.addEventListener(type, (e) => {
            e.preventDefault();
            if (type === "dragover") {
                dropZoneElement.classList.add("drop-zone--over");
            } else {
                dropZoneElement.classList.remove("drop-zone--over");
            }
        });
    });

    dropZoneElement.addEventListener("drop", (e) => {
        e.preventDefault();
        dropZoneElement.classList.remove("drop-zone--over");
        
        if (e.dataTransfer.files.length) {
            // Sincronización de archivos con el input nativo
            inputElement.files = e.dataTransfer.files;
            // Disparar manualmente el evento change para ejecutar la validación
            inputElement.dispatchEvent(new Event('change'));
        }
    });
};

// Ejecución de la inicialización
inicializarUI();