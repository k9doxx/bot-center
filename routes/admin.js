const express = require('express');
const router = express.Router();

// Middleware de autenticação
const requireAuth = (req, res, next) => {
    if (!req.session.user) {
        return res.redirect('/auth/login');
    }
    next();
};

// Middleware de admin
const requireAdmin = (req, res, next) => {
    if (!req.session.user || req.session.user.role !== 'admin') {
        return res.status(403).render('403');
    }
    next();
};

// Dashboard
router.get('/', requireAuth, (req, res) => {
    const stats = {
        totalBots: global.database.bots.length,
        botsAtivos: global.database.bots.filter(b => b.status === 'ativo').length,
        totalUsuarios: global.database.users.length,
        totalMensagens: global.database.bots.reduce((acc, b) => acc + b.mensagens, 0)
    };
    
    const botsRecentes = global.database.bots.slice(-5).reverse();
    const logsRecentes = global.database.logs.slice(-10).reverse();
    
    res.render('admin/dashboard', { 
        stats, 
        bots: botsRecentes,
        logs: logsRecentes
    });
});

// Gerenciar Bots
router.get('/bots', requireAuth, (req, res) => {
    res.render('admin/bots', { bots: global.database.bots });
});

// Adicionar Bot
router.post('/bots', requireAuth, (req, res) => {
    const { nome, plataforma, descricao, recursos } = req.body;
    
    const novoBot = {
        id: global.database.bots.length + 1,
        nome,
        plataforma,
        descricao,
        recursos: recursos.split(',').map(r => r.trim()),
        status: 'ativo',
        usuarios: 0,
        mensagens: 0,
        criadoEm: new Date()
    };
    
    global.database.bots.push(novoBot);
    
    global.database.logs.push({
        tipo: 'bot_criado',
        usuario: req.session.user.email,
        detalhes: `Bot "${nome}" criado`,
        data: new Date()
    });
    
    res.redirect('/admin/bots');
});

// Editar Bot
router.post('/bots/:id', requireAuth, (req, res) => {
    const { id } = req.params;
    const { nome, plataforma, descricao, recursos, status } = req.body;
    
    const botIndex = global.database.bots.findIndex(b => b.id === parseInt(id));
    
    if (botIndex !== -1) {
        global.database.bots[botIndex] = {
            ...global.database.bots[botIndex],
            nome,
            plataforma,
            descricao,
            recursos: recursos.split(',').map(r => r.trim()),
            status
        };
        
        global.database.logs.push({
            tipo: 'bot_editado',
            usuario: req.session.user.email,
            detalhes: `Bot "${nome}" editado`,
            data: new Date()
        });
    }
    
    res.redirect('/admin/bots');
});

// Deletar Bot
router.post('/bots/:id/delete', requireAuth, (req, res) => {
    const { id } = req.params;
    const bot = global.database.bots.find(b => b.id === parseInt(id));
    
    global.database.bots = global.database.bots.filter(b => b.id !== parseInt(id));
    
    if (bot) {
        global.database.logs.push({
            tipo: 'bot_deletado',
            usuario: req.session.user.email,
            detalhes: `Bot "${bot.nome}" deletado`,
            data: new Date()
        });
    }
    
    res.redirect('/admin/bots');
});

// Toggle Status do Bot
router.post('/bots/:id/toggle', requireAuth, (req, res) => {
    const { id } = req.params;
    const bot = global.database.bots.find(b => b.id === parseInt(id));
    
    if (bot) {
        bot.status = bot.status === 'ativo' ? 'pausado' : 'ativo';
        
        global.database.logs.push({
            tipo: 'bot_status',
            usuario: req.session.user.email,
            detalhes: `Bot "${bot.nome}" ${bot.status}`,
            data: new Date()
        });
    }
    
    res.redirect('/admin/bots');
});

// Gerenciar Usuários (apenas admin)
router.get('/users', requireAdmin, (req, res) => {
    res.render('admin/users', { users: global.database.users });
});

// Deletar Usuário
router.post('/users/:id/delete', requireAdmin, (req, res) => {
    const { id } = req.params;
    global.database.users = global.database.users.filter(u => u.id !== parseInt(id));
    res.redirect('/admin/users');
});

// Logs
router.get('/logs', requireAuth, (req, res) => {
    res.render('admin/logs', { logs: global.database.logs.reverse() });
});

module.exports = router;
