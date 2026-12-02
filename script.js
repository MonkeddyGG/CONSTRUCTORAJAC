document.addEventListener('DOMContentLoaded', () => {
    const header = document.getElementById('header');
    const menuToggle = document.getElementById('menu-toggle');
    const nav = document.getElementById('nav');
    const navLinks = document.querySelectorAll('.nav-link');

    // 1. Año dinámico en el footer
    const yearEl = document.getElementById('year');
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }

    // 2. Cambio de estilo del Header al hacer scroll
    const handleScroll = () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll();

    // 3. Menú responsivo para móviles
    menuToggle.addEventListener('click', () => {
        nav.classList.toggle('open');
        const icon = menuToggle.querySelector('i');
        if (nav.classList.contains('open')) {
            icon.classList.replace('ph-list', 'ph-x');
        } else {
            icon.classList.replace('ph-x', 'ph-list');
        }
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            nav.classList.remove('open');
            const icon = menuToggle.querySelector('i');
            icon.classList.replace('ph-x', 'ph-list');
        });
    });

    // 4. Resaltar enlace activo según sección visible
    const sections = document.querySelectorAll('section[id]');
    window.addEventListener('scroll', () => {
        const scrollY = window.pageYOffset;
        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 120;
            const sectionId = section.getAttribute('id');
            const currentLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

            if (currentLink) {
                if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                    currentLink.classList.add('active');
                } else {
                    currentLink.classList.remove('active');
                }
            }
        });
    });

    // 5. Filtrado interactivo de la galería
    const filterBtns = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            galleryItems.forEach(item => {
                const category = item.getAttribute('data-category');
                if (filterValue === 'all' || filterValue === category) {
                    item.classList.remove('hide');
                } else {
                    item.classList.add('hide');
                }
            });
        });
    });

    // 6. Lightbox para ampliar imágenes de la galería
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const lightboxClose = document.getElementById('lightbox-close');

    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            const img = item.querySelector('img');
            const title = item.querySelector('h4').textContent;
            const desc = item.querySelector('p').textContent;

            lightboxImg.src = img.src;
            lightboxCaption.innerHTML = `<strong>${title}</strong> — ${desc}`;
            lightbox.classList.add('open');
        });
    });

    lightboxClose.addEventListener('click', () => {
        lightbox.classList.remove('open');
    });

    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            lightbox.classList.remove('open');
        }
    });

    // 7. Preselección de servicio al hacer clic en una tarjeta de servicios
    const serviceLinks = document.querySelectorAll('.service-link');
    const serviceSelect = document.getElementById('servicio');

    serviceLinks.forEach(link => {
        link.addEventListener('click', () => {
            const chosenService = link.getAttribute('data-service');
            if (serviceSelect && chosenService) {
                serviceSelect.value = chosenService;
            }
        });
    });

    // 8. Envío de formulario de cotización directo a WhatsApp
    const quoteForm = document.getElementById('quote-form');
    const formFeedback = document.getElementById('form-feedback');

    if (quoteForm) {
        quoteForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const nombre = document.getElementById('nombre').value.trim();
            const telefono = document.getElementById('telefono').value.trim();
            const email = document.getElementById('email').value.trim();
            const servicio = document.getElementById('servicio').value;
            const superficie = document.getElementById('superficie').value.trim() || 'No especificada';
            const presupuesto = document.getElementById('presupuesto').value;
            const detalles = document.getElementById('detalles').value.trim();

            const mensaje = `Hola *Constructora e Inmobiliaria Jac*, solicito una cotización:%0A%0A` +
                `*Nombre:* ${encodeURIComponent(nombre)}%0A` +
                `*Teléfono:* ${encodeURIComponent(telefono)}%0A` +
                `*Correo:* ${encodeURIComponent(email)}%0A` +
                `*Servicio:* ${encodeURIComponent(servicio)}%0A` +
                `*Superficie aprox.:* ${encodeURIComponent(superficie)} m²%0A` +
                `*Inversión estimada:* ${encodeURIComponent(presupuesto)}%0A` +
                `*Detalles:* ${encodeURIComponent(detalles)}`;

            const whatsappURL = `https://wa.me/524422396313?text=${mensaje}`;

            formFeedback.textContent = 'Redirigiendo a WhatsApp con tu solicitud de cotización...';
            window.open(whatsappURL, '_blank', 'noopener');
            quoteForm.reset();
        });
    }

    // 9. Animación suave al hacer scroll (Intersection Observer)
    const revealElements = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    revealElements.forEach(el => observer.observe(el));
});