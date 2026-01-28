// Filtrar bots por plataforma
function filtrarBots(plataforma) {
    const cards = document.querySelectorAll('.bot-card');
    const botoes = document.querySelectorAll('.filtro-btn');
    
    // Atualizar botões ativos
    botoes.forEach(btn => {
        btn.classList.remove('active');
        if (btn.textContent.toLowerCase().includes(plataforma) || 
            (plataforma === 'todos' && btn.textContent.toLowerCase().includes('todos'))) {
            btn.classList.add('active');
        }
    });
    
    // Filtrar cards com animação
    cards.forEach(card => {
        if (plataforma === 'todos' || card.dataset.plataforma === plataforma) {
            card.classList.remove('hidden');
            card.style.animation = 'fadeIn 0.5s ease';
        } else {
            card.classList.add('hidden');
        }
    });
}

// Scroll suave para links internos
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Formulário de contato
const formContato = document.getElementById('formContato');
if (formContato) {
    formContato.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Simular envio
        const btn = this.querySelector('button[type="submit"]');
        const originalText = btn.innerHTML;
        btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando...';
        btn.disabled = true;
        
        setTimeout(() => {
            alert('✅ Mensagem enviada com sucesso! Entraremos em contato em breve.');
            this.reset();
            btn.innerHTML = originalText;
            btn.disabled = false;
        }, 1500);
    });
}

// Navbar com efeito de scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        if (window.scrollY > 100) {
            navbar.style.background = 'rgba(45, 52, 54, 0.98)';
            navbar.style.boxShadow = '0 2px 20px rgba(0,0,0,0.1)';
        } else {
            navbar.style.background = 'rgba(45, 52, 54, 0.95)';
            navbar.style.boxShadow = 'none';
        }
    }
});

// Animação ao scroll (Intersection Observer)
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observar elementos para animação
document.querySelectorAll('.bot-card, .plataforma-card, .passo, .stat').forEach(el => {
    el.style.opacity = '0';
    observer.observe(el);
});

// Injetar animação CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
    }
    @keyframes fadeInUp {
        from { 
            opacity: 0; 
            transform: translateY(30px); 
        }
        to { 
            opacity: 1; 
            transform: translateY(0); 
        }
    }
`;
document.head.appendChild(style);

// Contador animado para estatísticas
function animateCounter(element, target) {
    let current = 0;
    const increment = target / 50;
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target.toLocaleString();
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current).toLocaleString();
        }
    }, 30);
}

// Ativar contadores quando visíveis
const statNumbers = document.querySelectorAll('.stat-number');
const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const target = parseInt(entry.target.textContent.replace(/\D/g, '')) || 0;
            if (target > 0) {
                animateCounter(entry.target, target);
            }
            counterObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

statNumbers.forEach(stat => counterObserver.observe(stat));
