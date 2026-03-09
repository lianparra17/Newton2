import { BaseComponent } from '../core/BaseComponent.js';
import { CONFIG } from '../config.js';

export class Animations extends BaseComponent {
    constructor() { super({ selectors: { ...CONFIG.SELECTORS.ANIMATION, CARDS: '.card, .explanation-card, .impact-card, .visual-container' }, classes: CONFIG.CLASSES }); }
    setup() {
        this.animatedElements = {
            fadeIn: document.querySelectorAll(this.options.selectors.FADE_UP),
            slideLeft: document.querySelectorAll(this.options.selectors.SLIDE_LEFT),
            slideRight: document.querySelectorAll(this.options.selectors.SLIDE_RIGHT),
            particles: document.querySelector(this.options.selectors.PARTICLES),
            counters: document.querySelectorAll(this.options.selectors.COUNTERS),
            cards: document.querySelectorAll(this.options.selectors.CARDS)
        };
        this.initScrollAnimations(); this.initParticles(); this.initCounterAnimations(); this.initCardEffects();
    }
    initScrollAnimations() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => { if (entry.isIntersecting) { this.animateElement(entry.target); observer.unobserve(entry.target); } });
        }, { root: null, rootMargin: '0px', threshold: 0.1 });
        Object.values(this.animatedElements).forEach(elements => {
            if (elements && elements.length) elements.forEach(element => observer.observe(element));
            else if (elements) observer.observe(elements);
        });
    }
    animateElement(element) {
        if (!element) return;
        if (element.classList.contains('fade-in-up') || element.classList.contains('slide-in-left') || element.classList.contains('slide-in-right')) {
            element.style.opacity = '1'; element.style.transform = element.classList.contains('fade-in-up') ? 'translateY(0)' : 'translateX(0)';
        }
    }
    initParticles() {
        const container = this.animatedElements.particles;
        if (!container) return;
        for (let i = 0; i < 20; i++) this.createParticle(container);
    }
    createParticle(container) {
        const particle = document.createElement('div'); particle.className = 'particle';
        const size = Math.random() * 15 + 5;
        particle.style.width = `${size}px`; particle.style.height = `${size}px`;
        particle.style.left = `${Math.random() * 100}%`; particle.style.top = `${Math.random() * 100}%`;
        particle.style.animationDuration = `${Math.random() * 10 + 10}s`; particle.style.animationDelay = `${Math.random() * -20}s`;
        container.appendChild(particle);
    }
    initCounterAnimations() {
        const counters = this.animatedElements.counters;
        if (!counters || !counters.length) return;
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => { if (entry.isIntersecting && !entry.target.classList.contains('animated')) { this.animateCounter(entry.target); entry.target.classList.add('animated'); } });
        }, { threshold: 0.5 });
        counters.forEach(counter => observer.observe(counter));
    }
    animateCounter(element) {
        const target = parseInt(element.textContent, 10); const step = Math.ceil(target / 125); let current = 0;
        const update = () => { current += step; if (current >= target) { element.textContent = target; return; } element.textContent = current; requestAnimationFrame(update); };
        update();
    }
    initCardEffects() {
        const cards = this.animatedElements.cards;
        if (!cards || !cards.length) return;
        cards.forEach(card => {
            card.addEventListener('mouseenter', () => { card.style.transform = 'translateY(-5px)'; card.style.boxShadow = '0 10px 20px rgba(0,0,0,0.1)'; });
            card.addEventListener('mouseleave', () => { card.style.transform = 'translateY(0)'; card.style.boxShadow = '0 5px 15px rgba(0,0,0,0.05)'; });
        });
    }
}
