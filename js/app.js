import { ApiConverter } from './api-converter.js';
import { ManualConverter } from './manual-converter.js';
import { TabManager } from './tab-manager.js';

// Inicializar la aplicación cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    // Inicializar gestor de pestañas
    new TabManager();
    
    // Inicializar conversores
    new ApiConverter();
    new ManualConverter();
});