export class Utils {
    static getElement(selector) {
        const element = document.querySelector(selector);
        if (!element) console.warn(`Elemento no encontrado: ${selector}`);
        return element;
    }
    static checkElements(elements) {
        return Object.values(elements).every(selector => {
            const exists = !!document.querySelector(selector);
            if (!exists) console.warn(`Elemento no encontrado: ${selector}`);
            return exists;
        });
    }
    static generateId() { return 'id-' + Math.random().toString(36).substr(2, 9); }
    static formatDate(date = new Date()) { return date.toLocaleDateString('es-ES', { year: 'numeric', month: 'long', day: 'numeric' }); }
}
