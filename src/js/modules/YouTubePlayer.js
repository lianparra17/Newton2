import { BaseComponent } from '../core/BaseComponent.js';
import { CONFIG } from '../config.js';

export class YouTubePlayer extends BaseComponent {
    constructor() {
        super({ selectors: CONFIG.SELECTORS.VIDEO, classes: CONFIG.CLASSES, messages: CONFIG.MESSAGES.VIDEO });
        this.handleLoadClick = this.handleLoadClick.bind(this);
        this.handleKeyPress = this.handleKeyPress.bind(this);
    }
    setup() {
        this.elements = { player: document.querySelector(this.options.selectors.PLAYER), urlInput: document.querySelector(this.options.selectors.URL_INPUT), loadBtn: document.querySelector(this.options.selectors.LOAD_BTN), status: null };
        if (!this.elements.player) throw new Error('Reproductor de video no encontrado');
        this.state = { isLoading: false, currentVideoId: null };
    }
    bindEvents() {
        if (this.elements.loadBtn) this.elements.loadBtn.addEventListener('click', this.handleLoadClick);
        if (this.elements.urlInput) { this.elements.urlInput.addEventListener('keypress', this.handleKeyPress); this.elements.urlInput.addEventListener('focus', () => this.elements.urlInput.select()); }
    }
    handleLoadClick() {
        if (!this.elements.urlInput) return;
        const url = this.elements.urlInput.value.trim();
        if (!url) return;
        const videoId = this.extractVideoId(url);
        if (!videoId) { this.showError(this.options.messages.INVALID_URL); return; }
        this.loadVideo(videoId);
    }
    handleKeyPress(e) { if (e.key === 'Enter') this.handleLoadClick(); }
    extractVideoId(url) {
        if (!url) return null;
        const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
        const match = url.match(regExp);
        return (match && match[2].length === 11) ? match[2] : null;
    }
    loadVideo(videoId) {
        if (this.state.isLoading || !videoId) return;
        this.state.isLoading = true; this.state.currentVideoId = videoId;
        this.showLoading(); this.clearPlayer();
        const iframe = document.createElement('iframe');
        iframe.setAttribute('src', `${CONFIG.YOUTUBE_API}${videoId}?autoplay=1&rel=0`);
        iframe.setAttribute('frameborder', '0'); iframe.setAttribute('allowfullscreen', '');
        iframe.setAttribute('allow', 'accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture');
        if (this.elements.player) this.elements.player.appendChild(iframe);
        this.state.isLoading = false;
    }
    showLoading() {
        if (!this.elements.player) return;
        this.clearPlayer();
        const loadingDiv = document.createElement('div'); loadingDiv.className = 'video-loading';
        loadingDiv.innerHTML = `<div class="spinner"></div><p>${this.options.messages.LOADING}</p>`;
        this.elements.player.appendChild(loadingDiv);
    }
    clearPlayer() { if (!this.elements.player) return; while (this.elements.player.firstChild) this.elements.player.removeChild(this.elements.player.firstChild); }
    showError(message) {
        console.error(`${this.constructor.name}: ${message}`);
        if (!this.elements.player) return;
        this.clearPlayer();
        const errorDiv = document.createElement('div'); errorDiv.className = `video-error ${this.options.classes.ERROR}`;
        errorDiv.innerHTML = `<i class="fas fa-exclamation-triangle"></i><p>${message}</p>`;
        this.elements.player.appendChild(errorDiv);
    }
    unbindEvents() {
        if (this.elements.loadBtn) this.elements.loadBtn.removeEventListener('click', this.handleLoadClick);
        if (this.elements.urlInput) this.elements.urlInput.removeEventListener('keypress', this.handleKeyPress);
    }
}
