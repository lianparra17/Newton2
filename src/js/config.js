export const CONFIG = {
    YOUTUBE_API: 'https://www.youtube.com/embed/',
    SELECTORS: {
        NAV: { LINKS: '.nav-link', HAMBURGER: '.hamburger', NAV_CONTAINER: '.nav-links', LOGO: '.logo', HEADER: '#header' },
        VIDEO: { PLAYER: '#youtube-player', URL_INPUT: '#youtube-url', LOAD_BTN: '#load-video' },
        DOWNLOAD: { BUTTON: '#download-project', STATUS: '.download-status', STATUS_TEXT: '.download-status small' },
        ANIMATION: { FADE_UP: '.fade-in-up', SLIDE_LEFT: '.slide-in-left', SLIDE_RIGHT: '.slide-in-right', PARTICLES: '.particles-container', COUNTERS: '.animate-number' }
    },
    CLASSES: { ACTIVE: 'active', VISIBLE: 'visible', HIDDEN: 'hidden', LOADING: 'loading', ERROR: 'error' },
    MESSAGES: {
        DOWNLOAD: { PREPARING: 'Preparando descarga...', COMPLETE: '\u00a1Descarga completada!', ERROR: 'Error al generar la descarga', GENERATING: 'Generando archivo...' },
        VIDEO: { INVALID_URL: 'Por favor ingresa una URL v\u00e1lida de YouTube', LOADING: 'Cargando video...', ERROR: 'Error al cargar el video' }
    }
};
