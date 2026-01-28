const express = require('express');
const router = express.Router();

// Listar todos os bots
router.get('/bots', (req, res) => {
    res.json(global.database.bots);
});

// Bot específico
router.get('/bots/:id', (req, res) => {
    const bot = global.database.bots.find(b => b.id === parseInt(req.params.id));
    if (bot) {
        res.json(bot);
    } else {
        res.status(404).json({ error: 'Bot não encontrado' });
    }
});

// Filtrar por plataforma
router.get('/bots/plataforma/:plataforma', (req, res) => {
    const bots = global.database.bots.filter(b => b.plataforma === req.params.plataforma);
    res.json(bots);
});

// Estatísticas
router.get('/stats', (req, res) => {
    res.json({
        totalBots: global.database.bots.length,
        botsAtivos: global.database.bots.filter(b => b.status === 'ativo').length,
        totalUsuarios: global.database.bots.reduce((acc, b) => acc + b.usuarios, 0),
        totalMensagens: global.database.bots.reduce((acc, b) => acc + b.mensagens, 0)
    });
});

module.exports = router;
