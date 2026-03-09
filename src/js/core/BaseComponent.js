export class BaseComponent {
    constructor(options = {}) {
        this.options = options;
        this.elements = {};
        this.isInitialized = false;
        this.init();
    }
    init() {
        if (this.isInitialized) return;
        try { this.setup(); this.bindEvents(); this.isInitialized = true; }
        catch (error) { console.error(`Error al inicializar ${this.constructor.name}:`, error); }
    }
    setup() {}
    bindEvents() {}
    destroy() { this.unbindEvents(); this.elements = {}; this.isInitialized = false; }
    unbindEvents() {}
    showError(message, error) { console.error(`${this.constructor.name}: ${message}`, error || ''); }
}
