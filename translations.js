// ===== Translations =====
const translations = {
    es: {
        nav: {
            home: 'Inicio',
            skills: 'Habilidades',
            projects: 'Proyectos',
            contact: 'Contacto'
        },
        hero: {
            greeting: '¡Hola! Soy',
            description: 'Construyendo soluciones confiables mediante arquitectura limpia, patrones sólidos y tecnologías modernas.',
            cta: 'Ver Proyectos',
            scroll: 'Scroll'
        },
        skills: {
            title: 'Habilidades',
            subtitle: 'Tecnologías y herramientas con las que trabajo',
            languages: 'Lenguajes de Programación',
            frameworks: 'Frameworks & Librerías',
            databases: 'Bases de Datos',
            devops: 'DevOps & Cloud',
            tools: 'Herramientas'
        },
        projects: {
            title: 'Proyectos',
            subtitle: 'Algunos de mis trabajos recientes',
            loading: 'Cargando proyectos...',
            error: 'Error al cargar los proyectos. Por favor, recarga la página.'
        },
        contact: {
            title: 'Contacto',
            subtitle: '¿Tienes un proyecto en mente? ¡Hablemos!',
            email: 'Email',
            sendEmail: 'Enviar correo',
            linkedin: 'LinkedIn',
            connect: 'Conectémonos',
            viewProfile: 'Ver perfil',
            github: 'GitHub',
            checkCode: 'Revisa mi código',
            viewRepos: 'Ver repos'
        },
        footer: {
            copyright: '© {year} Todos los derechos reservados.'
        }
    },
    en: {
        nav: {
            home: 'Home',
            skills: 'Skills',
            projects: 'Projects',
            contact: 'Contact'
        },
        hero: {
            greeting: "Hi! I'm",
            description: 'Building reliable solutions through clean architecture, solid patterns and modern technologies.',
            cta: 'View Projects',
            scroll: 'Scroll'
        },
        skills: {
            title: 'Skills',
            subtitle: 'Technologies and tools I work with',
            languages: 'Programming Languages',
            frameworks: 'Frameworks & Libraries',
            databases: 'Databases',
            devops: 'DevOps & Cloud',
            tools: 'Tools'
        },
        projects: {
            title: 'Projects',
            subtitle: 'Some of my recent work',
            loading: 'Loading projects...',
            error: 'Error loading projects. Please reload the page.'
        },
        contact: {
            title: 'Contact',
            subtitle: 'Have a project in mind? Let\'s talk!',
            email: 'Email',
            sendEmail: 'Send email',
            linkedin: 'LinkedIn',
            connect: 'Let\'s connect',
            viewProfile: 'View profile',
            github: 'GitHub',
            checkCode: 'Check my code',
            viewRepos: 'View repos'
        },
        footer: {
            copyright: '© {year} All rights reserved.'
        }
    }
};

// Get nested translation by key path (e.g., "nav.home")
function getTranslation(lang, key) {
    const keys = key.split('.');
    let value = translations[lang];
    
    for (const k of keys) {
        if (value && value[k] !== undefined) {
            value = value[k];
        } else {
            return null;
        }
    }
    
    return value;
}

// Current language
let currentLang = localStorage.getItem('portfolio-lang') || 'es';

// Apply translations to the page
function applyTranslations(lang) {
    currentLang = lang;
    localStorage.setItem('portfolio-lang', lang);
    
    // Update HTML lang attribute
    document.documentElement.lang = lang;
    
    // Update all elements with data-i18n attribute
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        let translation = getTranslation(lang, key);
        
        if (translation) {
            // Handle special cases with dynamic content
            if (key === 'footer.copyright') {
                const year = new Date().getFullYear();
                translation = translation.replace('{year}', year);
            }
            
            // Check if element has an icon to preserve
            const icon = element.querySelector('i');
            if (icon && key === 'hero.cta') {
                element.innerHTML = `${translation} <i class="fas fa-arrow-right"></i>`;
            } else {
                element.textContent = translation;
            }
        }
    });
    
    // Update current language display
    const currentLangSpan = document.getElementById('current-lang');
    if (currentLangSpan) {
        currentLangSpan.textContent = lang.toUpperCase();
    }
    
    // Update active state in dropdown
    document.querySelectorAll('.lang-option').forEach(option => {
        option.classList.toggle('active', option.dataset.lang === lang);
    });
    
    // Reload contact cards with new language
    if (typeof loadContactInfo === 'function') {
        loadContactInfo();
    }
}

// Initialize language selector
function initLanguageSelector() {
    const langToggle = document.getElementById('lang-toggle');
    const langSelector = document.querySelector('.lang-selector');
    const langOptions = document.querySelectorAll('.lang-option');
    
    if (!langToggle || !langSelector) return;
    
    // Toggle dropdown
    langToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        langSelector.classList.toggle('active');
    });
    
    // Close dropdown when clicking outside
    document.addEventListener('click', (e) => {
        if (!langSelector.contains(e.target)) {
            langSelector.classList.remove('active');
        }
    });
    
    // Language option click
    langOptions.forEach(option => {
        option.addEventListener('click', () => {
            const lang = option.dataset.lang;
            applyTranslations(lang);
            langSelector.classList.remove('active');
            
            // Reload projects if function exists
            if (typeof loadProjects === 'function') {
                loadProjects();
            }
        });
    });
    
    // Apply saved language on load
    applyTranslations(currentLang);
}

// Export for use in script.js
window.translations = translations;
window.currentLang = currentLang;
window.getTranslation = getTranslation;
window.applyTranslations = applyTranslations;
