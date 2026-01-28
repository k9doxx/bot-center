const express = require('express');
const session = require('express-session');
const cors = require('cors');
const helmet = require('helmet');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(helmet({ contentSecurityPolicy: false }));
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

// Sessão
app.use(session({
    secret: process.env.SESSION_SECRET || 'bot-center-secret-key',
    resave: false,
    saveUninitialized: false,
    cookie: { 
        secure: false,
        maxAge: 24 * 60 * 60 * 1000 // 24 horas
    }
}));

// Variáveis globais para views
app.use((req, res, next) => {
    res.locals.user = req.session.user || null;
    next();
});

// View Engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Base de dados em memória (substitua por MongoDB depois)
global.database = {
    users: [
        {
            id: 1,
            nome: 'Admin',
            email: 'admin@botcenter.com',
            senha: '$2a$10$xQxJZKjFxVzKjvH5GxjKhOJ5q1q5q5q5q5q5q5q5q5q5q5q5q5q5q', // admin123
            role: 'admin',
            criadoEm: new Date()
        }
    ],
    bots: [
        {
            id: 1,
            nome: 'Bot Atendimento',
            plataforma: 'whatsapp',
            descricao: 'Bot completo para atendimento automático no WhatsApp',
            recursos: ['Respostas automáticas', 'Menu interativo', 'Envio de mídia', 'Horário de funcionamento'],
            status: 'ativo',
            usuarios: 150,
            mensagens: 5420,
            criadoEm: new Date()
        },
        {
            id: 2,
            nome: 'Bot Moderador',
            plataforma: 'discord',
            descricao: 'Moderação completa para seu servidor Discord',
            recursos: ['Anti-spam', 'Auto-mod', 'Logs detalhados', 'Sistema de warns'],
            status: 'ativo',
            usuarios: 320,
            mensagens: 12500,
            criadoEm: new Date()
        },
        {
            id: 3,
            nome: 'Bot Grupo',
            plataforma: 'telegram',
            descricao: 'Gerencie seus grupos do Telegram facilmente',
            recursos: ['Boas-vindas', 'Anti-flood', 'Filtros de palavras', 'Comandos admin'],
            status: 'ativo',
            usuarios: 89,
            mensagens: 3200,
            criadoEm: new Date()
        },
        {
            id: 4,
            nome: 'Bot Música',
            plataforma: 'discord',
            descricao: 'Toque músicas no seu servidor',
            recursos: ['YouTube', 'Spotify', 'Sistema de fila', 'Playlists'],
            status: 'pausado',
            usuarios: 200,
            mensagens: 8900,
            criadoEm: new Date()
        }
    ],
    logs: []
};

// Rotas
const authRoutes = require('./routes/auth');
const adminRoutes = require('./routes/admin');
const apiRoutes = require('./routes/api');

app.use('/auth', authRoutes);
app.use('/admin', adminRoutes);
app.use('/api', apiRoutes);

// Página inicial
app.get('/', (req, res) => {
    const bots = global.database.bots.filter(b => b.status === 'ativo');
    const stats = {
        totalBots: global.database.bots.length,
        totalUsuarios: global.database.bots.reduce((acc, b) => acc + b.usuarios, 0),
        totalMensagens: global.database.bots.reduce((acc, b) => acc + b.mensagens, 0)
    };
    res.render('index', { bots, stats });
});

// 404
app.use((req, res) => {
    res.status(404).render('404');
});

app.listen(PORT, () => {
    console.log(`🚀 BotCenter rodando em http://localhost:${PORT}`);
    console.log(`👤 Admin: admin@botcenter.com / admin123`);
});
