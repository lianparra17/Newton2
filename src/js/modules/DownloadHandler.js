import { BaseComponent } from '../core/BaseComponent.js';
import { CONFIG } from '../config.js';

export class DownloadHandler extends BaseComponent {
    constructor() {
        super({ selectors: CONFIG.SELECTORS.DOWNLOAD, classes: CONFIG.CLASSES, messages: CONFIG.MESSAGES.DOWNLOAD });
        this.handleDownloadClick = this.handleDownloadClick.bind(this);
    }
    setup() {
        this.elements = { downloadBtn: document.querySelector(this.options.selectors.BUTTON), status: document.querySelector(this.options.selectors.STATUS), statusText: document.querySelector(this.options.selectors.STATUS_TEXT) };
        if (typeof JSZip === 'undefined') { console.warn('JSZip no est\u00e1 cargado.'); this.disableDownload('Funcionalidad de descarga no disponible'); return; }
        this.state = { isProcessing: false, zip: null };
    }
    bindEvents() { if (this.elements.downloadBtn) this.elements.downloadBtn.addEventListener('click', this.handleDownloadClick); }
    async handleDownloadClick() {
        if (this.state.isProcessing) return;
        try {
            this.state.isProcessing = true; this.updateStatus(this.options.messages.PREPARING, 'info');
            this.state.zip = new JSZip(); await this.addFilesToZip();
            this.updateStatus(this.options.messages.GENERATING, 'info');
            const content = await this.state.zip.generateAsync({ type: 'blob', compression: 'DEFLATE', compressionOptions: { level: 6 } });
            this.downloadFile(content, 'newton-laws-project.zip');
            this.updateStatus(this.options.messages.COMPLETE, 'success');
        } catch (error) { console.error('Error al generar ZIP:', error); this.updateStatus(this.options.messages.ERROR, 'error'); }
        finally { this.state.isProcessing = false; }
    }
    async addFilesToZip() {
        if (!this.state.zip) return;
        this.state.zip.file('index.html', this.formatHtml(document.documentElement.outerHTML));
        const styles = document.querySelectorAll('style, link[rel="stylesheet"]'); const cssFolder = this.state.zip.folder('css');
        for (const style of styles) { if (style.tagName === 'STYLE') cssFolder.file('styles.css', style.textContent); else if (style.href) { try { const r = await fetch(style.href); cssFolder.file(style.href.split('/').pop(), await r.text()); } catch(e) {} } }
        const scripts = document.querySelectorAll('script[src]'); const jsFolder = this.state.zip.folder('js');
        for (const script of scripts) { if (!script.src.includes('http') || script.src.includes(window.location.host)) { try { const r = await fetch(script.src); jsFolder.file(script.src.split('/').pop(), await r.text()); } catch(e) {} } }
    }
    formatHtml(html) { return html.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '').replace(/<\/body>/, '\n    </body>'); }
    downloadFile(content, filename) {
        const url = URL.createObjectURL(content); const a = document.createElement('a'); a.href = url; a.download = filename;
        document.body.appendChild(a); a.click();
        setTimeout(() => { document.body.removeChild(a); URL.revokeObjectURL(url); }, 100);
    }
    updateStatus(message, type = 'info') {
        if (!this.elements.statusText) return;
        this.elements.statusText.textContent = message;
        if (this.elements.status) { this.elements.status.className = 'download-status'; this.elements.status.classList.add(type === 'error' ? this.options.classes.ERROR : type); }
    }
    disableDownload(reason) {
        if (this.elements.downloadBtn) { this.elements.downloadBtn.disabled = true; this.elements.downloadBtn.title = reason; }
        if (this.elements.statusText) this.elements.statusText.textContent = reason;
    }
    unbindEvents() { if (this.elements.downloadBtn) this.elements.downloadBtn.removeEventListener('click', this.handleDownloadClick); }
}
