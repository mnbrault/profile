// i18n System for Martin's Profile
class I18n {
  constructor() {
    // Check URL parameter first, then localStorage, then default to 'en'
    const urlParams = new URLSearchParams(window.location.search);
    const urlLang = urlParams.get('lang');
    this.currentLang = urlLang && (urlLang === 'fr' || urlLang === 'en') 
      ? urlLang 
      : localStorage.getItem('preferredLanguage') || 'en';
    this.translations = {};
    this.init();
  }

  async init() {
    await this.loadTranslations();
    this.render();
    this.setupLanguageSwitcher();
    this.updateLanguageSwitcher();
  }

  async loadTranslations() {
    try {
      const response = await fetch(`locales/${this.currentLang}.json`);
      this.translations = await response.json();
    } catch (error) {
      console.error('Error loading translations:', error);
      // Fallback to English if current language fails
      if (this.currentLang !== 'en') {
        this.currentLang = 'en';
        const response = await fetch(`locales/en.json`);
        this.translations = await response.json();
      }
    }
  }

  t(key) {
    const keys = key.split('.');
    let value = this.translations;
    for (const k of keys) {
      value = value?.[k];
      if (value === undefined) return `[${key}]`;
    }
    return value;
  }

  async switchLanguage(lang) {
    if (lang === this.currentLang) return;
    this.currentLang = lang;
    localStorage.setItem('preferredLanguage', lang);
    await this.loadTranslations();
    this.render();
    this.updateLanguageSwitcher();
  }

  render() {
    // Update page title
    document.title = this.t('meta.title');

    // Update all elements with data-i18n attribute
    document.querySelectorAll('[data-i18n]').forEach(element => {
      const key = element.getAttribute('data-i18n');
      const translation = this.t(key);
      
      if (element.tagName === 'INPUT' && element.type === 'button') {
        element.value = translation;
      } else if (element.hasAttribute('data-i18n-html')) {
        element.innerHTML = translation;
      } else {
        element.textContent = translation;
      }
    });

    // Update elements with data-i18n-placeholder
    document.querySelectorAll('[data-i18n-placeholder]').forEach(element => {
      const key = element.getAttribute('data-i18n-placeholder');
      element.placeholder = this.t(key);
    });

    // Update elements with data-i18n-href
    document.querySelectorAll('[data-i18n-href]').forEach(element => {
      const key = element.getAttribute('data-i18n-href');
      element.href = this.t(key);
    });
  }

  setupLanguageSwitcher() {
    const switcher = document.getElementById('language-switcher');
    if (switcher) {
      switcher.addEventListener('click', (e) => {
        e.preventDefault();
        const newLang = this.currentLang === 'fr' ? 'en' : 'fr';
        this.switchLanguage(newLang);
      });
    }
  }

  updateLanguageSwitcher() {
    const switcher = document.getElementById('language-switcher');
    if (switcher) {
      switcher.textContent = this.currentLang === 'fr' ? 'EN' : 'FR';
    }
  }
}

// Initialize i18n when DOM is ready
let i18n;
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    i18n = new I18n();
  });
} else {
  i18n = new I18n();
}
