// ===== Navigation Toggle =====
const navToggle = document.getElementById('nav-toggle');
const navMenu = document.querySelector('.nav-menu');

navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    const icon = navToggle.querySelector('i');
    if (navMenu.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
    } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    }
});

// Close menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        const icon = navToggle.querySelector('i');
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    });
});

// ===== Header Scroll Effect =====
const header = document.querySelector('.header');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.style.boxShadow = '0 5px 30px rgba(0, 0, 0, 0.3)';
    } else {
        header.style.boxShadow = 'none';
    }
});

// ===== Load Projects from JSON =====
async function loadProjects() {
    const container = document.getElementById('projects-container');
    const lang = window.currentLang || 'es';
    
    try {
        const response = await fetch('./proyectos.json');
        
        if (!response.ok) {
            throw new Error('Error al cargar los proyectos');
        }
        
        const projects = await response.json();
        
        // Clear loading message
        container.innerHTML = '';
        
        // Generate project cards
        projects.forEach((project, index) => {
            const card = createProjectCard(project, index);
            container.appendChild(card);
        });
        
    } catch (error) {
        console.error('Error:', error);
        const errorMsg = window.translations 
            ? window.translations[lang].projects.error 
            : 'Error al cargar los proyectos. Por favor, recarga la página.';
        container.innerHTML = `
            <div class="projects-loading">
                <i class="fas fa-exclamation-triangle"></i>
                <p>${errorMsg}</p>
            </div>
        `;
    }
}

function createProjectCard(project, index) {
    const card = document.createElement('div');
    card.className = 'project-card';
    card.style.animationDelay = `${(index + 1) * 0.1}s`;
    
    // Extract technologies from description
    const tags = extractTechnologies(project.descripcion);
    
    // Determine project icon based on description
    const icon = getProjectIcon(project.descripcion);
    
    // Check if demo is available
    const hasDemo = project.youtube || project.imagen_url;
    const demoLink = project.youtube || project.imagen_url;
    
    card.innerHTML = `
        <div class="project-header">
            <div class="project-icon">
                <i class="${icon}"></i>
            </div>
            <h3 class="project-title">${project.nombre}</h3>
        </div>
        <p class="project-description">${truncateDescription(project.descripcion, 150)}</p>
        <div class="project-tags">
            ${tags.map(tag => `<span class="project-tag">${tag}</span>`).join('')}
        </div>
        <div class="project-links">
            <a href="${project.github}" target="_blank" class="project-link github">
                <i class="fab fa-github"></i> GitHub
            </a>
            ${hasDemo ? `
                <a href="${demoLink}" target="_blank" class="project-link demo">
                    <i class="fas fa-external-link-alt"></i> Demo
                </a>
            ` : ''}
        </div>
    `;
    
    return card;
}

function extractTechnologies(description) {
    const techKeywords = [
        'Java', 'Python', 'Dart', 'JavaScript', 'Spring Boot', 'Flask', 
        'FastAPI', 'Flutter', 'Firebase', 'JWT', 'MySQL', 'PostgreSQL', 
        'MongoDB', 'Docker', 'MapStruct', 'OpenAPI', 'ChromaDB', 'Gemini',
        'RAG', 'Clean Architecture', 'Arquitectura Hexagonal'
    ];
    
    const found = [];
    const descLower = description.toLowerCase();
    
    techKeywords.forEach(tech => {
        if (descLower.includes(tech.toLowerCase()) && !found.includes(tech)) {
            found.push(tech);
        }
    });
    
    // Limit to 4 tags max
    return found.slice(0, 4);
}

function getProjectIcon(description) {
    const descLower = description.toLowerCase();
    
    if (descLower.includes('móvil') || descLower.includes('flutter') || descLower.includes('mobile')) {
        return 'fas fa-mobile-alt';
    }
    if (descLower.includes('api') || descLower.includes('backend')) {
        return 'fas fa-server';
    }
    if (descLower.includes('chatbot') || descLower.includes('ia') || descLower.includes('gemini')) {
        return 'fas fa-robot';
    }
    if (descLower.includes('recetas') || descLower.includes('recomendación')) {
        return 'fas fa-utensils';
    }
    if (descLower.includes('seguridad') || descLower.includes('vulnerabilidad')) {
        return 'fas fa-shield-alt';
    }
    
    return 'fas fa-code';
}

function truncateDescription(text, maxLength) {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength).trim() + '...';
}

// ===== Contact Form Validation =====
const contactForm = document.getElementById('contact-form');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form values
        const name = document.getElementById('name');
        const email = document.getElementById('email');
        const message = document.getElementById('message');
        
        // Get error elements
        const nameError = document.getElementById('name-error');
        const emailError = document.getElementById('email-error');
        const messageError = document.getElementById('message-error');
        
        // Reset errors
        nameError.textContent = '';
        emailError.textContent = '';
        messageError.textContent = '';
        
        let isValid = true;
        
        // Validate name
        if (name.value.trim().length < 2) {
            nameError.textContent = 'El nombre debe tener al menos 2 caracteres';
            isValid = false;
        }
        
        // Validate email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email.value)) {
            emailError.textContent = 'Por favor, ingresa un email válido';
            isValid = false;
        }
        
        // Validate message
        if (message.value.trim().length < 10) {
            messageError.textContent = 'El mensaje debe tener al menos 10 caracteres';
            isValid = false;
        }
        
        if (isValid) {
            // Here you would normally send the form data to a server
            // For now, we'll just show a success message
            const submitBtn = contactForm.querySelector('.form-submit');
            const originalText = submitBtn.innerHTML;
            
            submitBtn.innerHTML = '<i class="fas fa-check"></i> ¡Mensaje Enviado!';
            submitBtn.style.background = '#10b981';
            submitBtn.disabled = true;
        
            // Reset form
            contactForm.reset();
            
            // Reset button after 3 seconds
            setTimeout(() => {
                submitBtn.innerHTML = originalText;
                submitBtn.style.background = '';
                submitBtn.disabled = false;
            }, 3000);
        }
    });
}

// ===== Smooth Scroll for anchor links =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const headerHeight = document.querySelector('.header').offsetHeight;
            const targetPosition = target.offsetTop - headerHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ===== Intersection Observer for animations =====
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
        }
    });
}, observerOptions);

// Observe sections for animation
document.querySelectorAll('.skill-category').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Add animate-in styles
const style = document.createElement('style');
style.textContent = `
    .animate-in {
        opacity: 1 !important;
        transform: translateY(0) !important;
    }
`;
document.head.appendChild(style);

// ===== Active Navigation Link =====
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    
    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
        
        if (navLink) {
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLink.classList.add('active');
            } else {
                navLink.classList.remove('active');
            }
        }
    });
});

// Add active link styles
const activeStyles = document.createElement('style');
activeStyles.textContent = `
    .nav-link.active {
        color: var(--accent-primary);
    }
    .nav-link.active::after {
        width: 100%;
    }
`;
document.head.appendChild(activeStyles);

// ===== Load Contact Info from JSON =====
async function loadContactInfo() {
    try {
        const response = await fetch('./contacto.json');
        
        if (!response.ok) {
            throw new Error('Error al cargar la información de contacto');
        }
        
        const contactData = await response.json();
        
        // Get current language translations
        const lang = window.currentLang || 'es';
        const t = window.translations ? window.translations[lang].contact : {
            email: 'Email',
            sendEmail: lang === 'es' ? 'Enviar correo' : 'Send email',
            linkedin: 'LinkedIn',
            connect: lang === 'es' ? 'Conectémonos' : "Let's connect",
            viewProfile: lang === 'es' ? 'Ver perfil' : 'View profile',
            github: 'GitHub',
            checkCode: lang === 'es' ? 'Revisa mi código' : 'Check my code',
            viewRepos: lang === 'es' ? 'Ver repos' : 'View repos'
        };
        
        // Update hero social links
        const heroSocial = document.getElementById('hero-social');
        if (heroSocial) {
            heroSocial.innerHTML = `
                <a href="${contactData.github}" target="_blank" class="social-link" aria-label="GitHub">
                    <i class="fab fa-github"></i>
                </a>
                <a href="https://${contactData.linkedin}" target="_blank" class="social-link" aria-label="LinkedIn">
                    <i class="fab fa-linkedin-in"></i>
                </a>
                <a href="mailto:${contactData.email}" class="social-link" aria-label="Email">
                    <i class="fas fa-envelope"></i>
                </a>
            `;
        }
        
        // Update contact section with cards
        const contactCards = document.getElementById('contact-cards');
        if (contactCards) {
            contactCards.innerHTML = `
                <a href="mailto:${contactData.email}" class="contact-card">
                    <div class="contact-card-icon">
                        <i class="fas fa-envelope"></i>
                    </div>
                    <h3 class="contact-card-title">${t.email}</h3>
                    <p class="contact-card-text">${contactData.email}</p>
                    <span class="contact-card-action">${t.sendEmail} <i class="fas fa-arrow-right"></i></span>
                </a>
                <a href="https://${contactData.linkedin}" target="_blank" class="contact-card">
                    <div class="contact-card-icon linkedin">
                        <i class="fab fa-linkedin-in"></i>
                    </div>
                    <h3 class="contact-card-title">${t.linkedin}</h3>
                    <p class="contact-card-text">${t.connect}</p>
                    <span class="contact-card-action">${t.viewProfile} <i class="fas fa-arrow-right"></i></span>
                </a>
                <a href="${contactData.github}" target="_blank" class="contact-card">
                    <div class="contact-card-icon github">
                        <i class="fab fa-github"></i>
                    </div>
                    <h3 class="contact-card-title">${t.github}</h3>
                    <p class="contact-card-text">${t.checkCode}</p>
                    <span class="contact-card-action">${t.viewRepos} <i class="fas fa-arrow-right"></i></span>
                </a>
            `;
        }
        
    } catch (error) {
        console.error('Error cargando contacto:', error);
    }
}

// ===== Initialize =====
document.addEventListener('DOMContentLoaded', () => {
    // Initialize language selector first
    if (typeof initLanguageSelector === 'function') {
        initLanguageSelector();
    }
    
    loadProjects();
    loadContactInfo();
    
    // Update copyright year automatically
    const copyrightElement = document.getElementById('copyright-year');
    if (copyrightElement) {
        const currentYear = new Date().getFullYear();
        const lang = window.currentLang || 'es';
        const copyrightText = lang === 'es' 
            ? `© ${currentYear} Todos los derechos reservados.`
            : `© ${currentYear} All rights reserved.`;
        copyrightElement.innerHTML = copyrightText;
    }
}); 
