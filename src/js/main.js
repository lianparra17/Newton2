import { App } from './app.js';

document.addEventListener('DOMContentLoaded', () => {
    try {
        window.app = new App();
        console.log('Aplicaci\u00f3n cargada correctamente');
    } catch (error) {
        console.error('Error al cargar la aplicaci\u00f3n:', error);
    }
});
