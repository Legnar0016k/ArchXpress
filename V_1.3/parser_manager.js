/**
 * ID: PARSER_MANAGER_005_REV
 * Descripción: Convierte texto plano de estructura en un mapa jerárquico.
 */

window.parser = {
    /**
     * Procesa el texto y retorna un objeto con la estructura
     */
    obtenerEstructura: (texto) => {
        const lineas = texto.split('\n');
        const estructura = [];
        const pila = [{ nivel: -1, carpeta: estructura }];

        lineas.forEach(linea => {
            if (!linea.trim()) return;

            // Calcular nivel de indentación basado en caracteres de árbol
            const match = linea.match(/^([│\s├└─]+)(.*)/);
            const prefijo = match ? match[1] : "";
            const nombre = (match ? match[2] : linea).trim();
            const nivel = prefijo.length;

            const esCarpeta = nombre.endsWith('/');
            const item = { 
                nombre: esCarpeta ? nombre.slice(0, -1) : nombre, 
                esCarpeta, 
                hijos: [] 
            };

            // Ajustar la pila según el nivel de profundidad
            while (pila.length > 1 && pila[pila.length - 1].nivel >= nivel) {
                pila.pop();
            }

            pila[pila.length - 1].carpeta.push(item);

            if (esCarpeta) {
                pila.push({ nivel: nivel, carpeta: item.hijos });
            }
        });

        if (estructura.length === 0) {
            throw new Error("El archivo TXT está vacío o no tiene un formato válido.");
        }

        return estructura;
    }
};

window.monitor.success("Módulo Parser vinculado al sistema global.");