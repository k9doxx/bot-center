// Funções do Modal
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// Fechar modal ao clicar fora
document.querySelectorAll('.modal').forEach(modal => {
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
});

// Fechar modal com ESC
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        document.querySelectorAll('.modal.active').forEach(modal => {
            modal.classList.remove('active');
            document.body.style.overflow = '';
        });
    }
});

// Confirmação de delete
document.querySelectorAll('form[onsubmit*="confirm"]').forEach(form => {
    form.onsubmit = function(e) {
        return confirm('Tem certeza que deseja deletar?');
    };
});

// Notificações Toast
function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
        <span>${message}</span>
    `;
    
    document.body.appendChild(toast);
    
    // Animar entrada
    setTimeout(() => toast.classList.add('show'), 10);
    
    // Remover após 3 segundos
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// Adicionar estilos do Toast
const toastStyles = document.createElement('style');
toastStyles.textContent = `
    .toast {
        position: fixed;
        bottom: 30px;
        right: 30px;
        padding: 15px 25px;
        border-radius: 10px;
        display: flex;
        align-items: center;
        gap: 10px;
        color: white;
        font-weight: 600;
        transform: translateX(120%);
        transition: transform 0.3s ease;
        z-index: 9999;
        box-shadow: 0 5px 20px rgba(0,0,0,0.2);
    }
    
    .toast.show {
        transform: translateX(0);
    }
    
    .toast-success {
        background: linear-gradient(135deg, #25D366, #128C7E);
    }
    
    .toast-error {
        background: linear-gradient(135deg, #e74c3c, #c0392b);
    }
`;
document.head.appendChild(toastStyles);

// Sidebar toggle para mobile
const menuToggle = document.querySelector('.menu-toggle');
const sidebar = document.querySelector('.sidebar');

if (menuToggle && sidebar) {
    menuToggle.addEventListener('click', () => {
        sidebar.classList.toggle('active');
    });
}

// Atualização em tempo real (simulada)
function updateStats() {
    const statNumbers = document.querySelectorAll('.stat-card .stat-number');
    statNumbers.forEach(stat => {
        const current = parseInt(stat.textContent.replace(/\D/g, '')) || 0;
        const change = Math.floor(Math.random() * 5) - 2; // -2 a +2
        const newValue = Math.max(0, current + change);
        
        if (newValue !== current) {
            stat.style.transition = 'transform 0.3s';
            stat.style.transform = 'scale(1.1)';
            setTimeout(() => {
                stat.textContent = newValue.toLocaleString();
                stat.style.transform = 'scale(1)';
            }, 150);
        }
    });
}

// Atualizar stats a cada 30 segundos (opcional)
// setInterval(updateStats, 30000);

// Highlight da nav ativa
const currentPath = window.location.pathname;
document.querySelectorAll('.nav-item').forEach(item => {
    if (item.getAttribute('href') === currentPath) {
        item.classList.add('active');
    } else if (currentPath !== '/admin' && item.getAttribute('href') !== '/admin') {
        // Mantém o active correto
    }
});

console.log('🤖 BotCenter Admin carregado!');
