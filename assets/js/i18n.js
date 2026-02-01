// Internationalization system
class I18n {
    constructor() {
        this.currentLang = localStorage.getItem('selectedLanguage') || 'fr';
        this.init();
    }
    
    init() {
        // Set initial language
        this.setLanguage(this.currentLang);
        
        // Add click events to language switcher buttons
        document.querySelectorAll('.lang-btn').forEach(button => {
            button.addEventListener('click', (e) => {
                const lang = e.target.dataset.lang;
                this.setLanguage(lang);
            });
        });
    }
    
    setLanguage(lang) {
        if (!translations[lang]) return;
        
        this.currentLang = lang;
        
        // Update HTML lang attribute and direction
        document.documentElement.lang = lang;
        document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
        
        // Save to localStorage
        localStorage.setItem('selectedLanguage', lang);
        
        // Update all translatable elements
        this.updateTextContent();
        
        // Update active state of language buttons
        document.querySelectorAll('.lang-btn').forEach(button => {
            if (button.dataset.lang === lang) {
                button.style.color = '#0066b3';
                button.style.fontWeight = 'bold';
            } else {
                button.style.color = '';
                button.style.fontWeight = '';
            }
        });
        
        // Dispatch event for other scripts to react to language change
        window.dispatchEvent(new CustomEvent('languageChanged', { detail: { lang } }));
    }
    
    updateTextContent() {
        // Update all elements with data-i18n attribute
        document.querySelectorAll('[data-i18n]').forEach(element => {
            const key = element.getAttribute('data-i18n');
            const text = this.translate(key);
            
            if (text) {
                // Check if the element is an input placeholder
                if (element.tagName === 'INPUT' && element.type !== 'submit' && element.type !== 'button') {
                    element.placeholder = text;
                } 
                // Check if the element is a button or submit input
                else if (element.tagName === 'BUTTON' || element.type === 'submit' || element.type === 'button') {
                    element.textContent = text;
                }
                // Check if the element is an option
                else if (element.tagName === 'OPTION') {
                    element.textContent = text;
                }
                // For other elements, check if they have HTML content
                else if (element.innerHTML.includes('<br>') || element.innerHTML.includes('</')) {
                    element.innerHTML = text;
                } else {
                    element.textContent = text;
                }
            }
        });
    }
    
    translate(key) {
        return translations[this.currentLang][key] || key;
    }
    
    getCurrentLanguage() {
        return this.currentLang;
    }
}

// Initialize i18n when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.i18n = new I18n();
});