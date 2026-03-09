import { Navigation } from './modules/Navigation.js';
import { YouTubePlayer } from './modules/YouTubePlayer.js';
import { Animations } from './modules/Animations.js';
import { DownloadHandler } from './modules/DownloadHandler.js';

export class App {
    constructor() {
        this.modules = {};
        this.initialize();
    }

    initialize() {
        try {
            console.log('Inicializando aplicaci\u00f3n...');
            this.initializeModules();
            this.setupGlobalEvents();
            console.log('Aplicaci\u00f3n inicializada correctamente');
        } catch (error) {
            console.error('Error al inicializar la aplicaci\u00f3n:', error);
        }
    }

    initializeModules() {
        this.modules.navigation = new Navigation();
        this.modules.youTubePlayer = new YouTubePlayer();
        this.modules.animations = new Animations();
        this.modules.downloadHandler = new DownloadHandler();
    }

    setupGlobalEvents() {
        window.addEventListener('error', (event) => console.error('Error no capturado:', event.error));
        window.addEventListener('unhandledrejection', (event) => console.error('Promesa rechazada:', event.reason));
    }

    destroy() {
        Object.values(this.modules).forEach(module => {
            if (module && typeof module.destroy === 'function') module.destroy();
        });
    }
}

document.addEventListener('DOMContentLoaded', () => { window.app = new App(); });
