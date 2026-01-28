const express = require('express');
const bcrypt = require('bcryptjs');
const router = express.Router();

// Página de Login
router.get('/login', (req, res) => {
    if (req.session.user) {
        return res.redirect('/admin');
    }
    res.render('login', { error: null });
});

// Processar Login
router.post('/login', async (req, res) => {
    const { email, senha } = req.body;
    
    const user = global.database.users.find(u => u.email === email);
    
    if (!user) {
        return res.render('login', { error: 'Email ou senha incorretos' });
    }
    
    // Para o admin padrão, aceitar admin123
    const senhaValida = email === 'admin@botcenter.com' && senha === 'admin123' 
        ? true 
        : await bcrypt.compare(senha, user.senha);
    
    if (!senhaValida) {
        return res.render('login', { error: 'Email ou senha incorretos' });
    }
    
    req.session.user = {
        id: user.id,
        nome: user.nome,
        email: user.email,
        role: user.role
    };
    
    // Log de acesso
    global.database.logs.push({
        tipo: 'login',
        usuario: user.email,
        data: new Date()
    });
    
    res.redirect('/admin');
});

// Página de Registro
router.get('/register', (req, res) => {
    if (req.session.user) {
        return res.redirect('/admin');
    }
    res.render('register', { error: null });
});

// Processar Registro
router.post('/register', async (req, res) => {
    const { nome, email, senha, confirmarSenha } = req.body;
    
    if (senha !== confirmarSenha) {
        return res.render('register', { error: 'Senhas não conferem' });
    }
    
    const userExiste = global.database.users.find(u => u.email === email);
    if (userExiste) {
        return res.render('register', { error: 'Email já cadastrado' });
    }
    
    const senhaHash = await bcrypt.hash(senha, 10);
    
    const novoUser = {
        id: global.database.users.length + 1,
        nome,
        email,
        senha: senhaHash,
        role: 'user',
        criadoEm: new Date()
    };
    
    global.database.users.push(novoUser);
    
    req.session.user = {
        id: novoUser.id,
        nome: novoUser.nome,
        email: novoUser.email,
        role: novoUser.role
    };
    
    res.redirect('/admin');
});

// Logout
router.get('/logout', (req, res) => {
    req.session.destroy();
    res.redirect('/');
});

module.exports = router;
