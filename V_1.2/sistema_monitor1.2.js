/**
 * ID: MONITOR_SYSTEM_001
 * Descripción: Gestión de logs estéticos para el sistema.
 */

const monitor = {
    info: (msg) => console.log(`%c[INFO] ${msg}`, "color: #3498db; font-weight: bold;"),
    success: (msg) => console.log(`%c[SUCCESS] ${msg}`, "color: #2ecc71; font-weight: bold;"),
    warn: (msg) => console.log(`%c[UI WARNING] ${msg}`, "color: #e67e22; font-weight: bold;"),
    error: (msg) => console.log(`%c[API ERROR] ${msg}`, "color: #e74c3c; font-weight: bold;")
};