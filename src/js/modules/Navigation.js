import { BaseComponent } from '../core/BaseComponent.js';
import { CONFIG } from '../config.js';

export class Navigation extends BaseComponent {
    constructor() { super({ selectors: CONFIG.SELECTORS.NAV, classes: CONFIG.CLASSES }); }
    setup() {
        this.elements = {
            navLinks: document.querySelectorAll(this.options.selectors.LINKS),
            hamburger: document.querySelector(this.options.selectors.HAMBURGER),
            navContainer: document.querySelector(this.options.selectors.NAV_CONTAINER),
            header: document.querySelector(this.options.selectors.HEADER)
        };
        if (!this.elements.header) throw new Error('Elemento header no encontrado');
    }
    bindEvents() {
        if (this.elements.navLinks) this.elements.navLinks.forEach(link => link.addEventListener('click', (e) => this.handleNavClick(e, link)));
        if (this.elements.hamburger) this.elements.hamburger.addEventListener('click', () => this.toggleMobileMenu());
        if (this.elements.navContainer) this.elements.navContainer.addEventListener('click', (e) => { if (e.target.tagName === 'A') this.closeMobileMenu(); });
        window.addEventListener('scroll', () => { this.handleScroll(); this.closeMobileMenu(); });
    }
    handleNavClick(e, link) {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        if (!targetId || targetId === '#') return;
        const targetElement = document.querySelector(targetId);
        if (targetElement) targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    toggleMobileMenu() {
        if (!this.elements.hamburger || !this.elements.navContainer) return;
        this.elements.hamburger.classList.toggle('active');
        this.elements.navContainer.classList.toggle('active');
        document.body.classList.toggle('nav-open');
    }
    closeMobileMenu() {
        if (!this.elements.hamburger || !this.elements.navContainer) return;
        this.elements.hamburger.classList.remove('active');
        this.elements.navContainer.classList.remove('active');
        document.body.classList.remove('nav-open');
    }
    handleScroll() {
        if (!this.elements.header) return;
        if (window.scrollY > 50) this.elements.header.classList.add('scrolled');
        else this.elements.header.classList.remove('scrolled');
    }
}
