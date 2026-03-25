const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config();

// 1. IMPORTANDO OS NOSSOS MOLDES
const User = require('./models/user');
const Cliente = require('./models/Cliente'); // NOVO
const Produto = require('./models/Produto'); // NOVO

const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const app = express();
app.use(cors());
app.use(express.json());

// 2. CONECTANDO AO BANCO DE DADOS
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('✅ Conectado ao MongoDB com sucesso!'))
    .catch((erro) => console.log('❌ Erro ao conectar no MongoDB:', erro));

// ==========================================
// ROTAS DE LOGIN
// ==========================================
app.post('/login', async (req, res) => {
    try {
        const { email, senha } = req.body;
        const usuario = await User.findOne({ email });
        if (!usuario) return res.status(400).json({ mensagem: 'Email não encontrado!' });

        const senhaValida = await bcrypt.compare(senha, usuario.senha);
        if (!senhaValida) return res.status(400).json({ mensagem: 'Senha incorreta!' });

        const token = jwt.sign(
            { id: usuario._id, nivelAcesso: usuario.nivelAcesso },
            process.env.JWT_SECRET,
            { expiresIn: '1d' }
        );
        res.status(200).json({ mensagem: 'Login realizado com sucesso!', token });
    } catch (erro) {
        res.status(500).json({ mensagem: 'Erro no servidor', detalhes: erro.message });
    }
});

// ==========================================
// ROTAS DE USUÁRIOS
// ==========================================
app.post('/usuarios', async (req, res) => {
    try {
        const { nome, email, senha, nivelAcesso } = req.body;
        const salt = await bcrypt.genSalt(10);
        const senhaCriptografada = await bcrypt.hash(senha, salt);

        const novoUsuario = await User.create({ nome, email, senha: senhaCriptografada, nivelAcesso });
        res.status(201).json(novoUsuario);
    } catch (erro) { res.status(400).json({ erro: erro.message }); }
});

app.get('/usuarios', async (req, res) => {
    try {
        const lista = await User.find();
        res.status(200).json(lista);
    } catch (erro) { res.status(500).json({ erro: erro.message }); }
});

app.put('/usuarios/:id', async (req, res) => {
    try {
        const atualizado = await User.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.status(200).json(atualizado);
    } catch (erro) { res.status(400).json({ erro: erro.message }); }
});

app.delete('/usuarios/:id', async (req, res) => {
    try {
        await User.findByIdAndDelete(req.params.id);
        res.status(200).json({ mensagem: 'Deletado com sucesso' });
    } catch (erro) { res.status(400).json({ erro: erro.message }); }
});

// ==========================================
// ROTAS DE CLIENTES (NOVO!)
// ==========================================
app.post('/clientes', async (req, res) => {
    try {
        const novoCliente = await Cliente.create(req.body);
        res.status(201).json(novoCliente);
    } catch (erro) { res.status(400).json({ erro: erro.message }); }
});

app.get('/clientes', async (req, res) => {
    try {
        const lista = await Cliente.find();
        res.status(200).json(lista);
    } catch (erro) { res.status(500).json({ erro: erro.message }); }
});

app.put('/clientes/:id', async (req, res) => {
    try {
        const atualizado = await Cliente.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.status(200).json(atualizado);
    } catch (erro) { res.status(400).json({ erro: erro.message }); }
});

app.delete('/clientes/:id', async (req, res) => {
    try {
        await Cliente.findByIdAndDelete(req.params.id);
        res.status(200).json({ mensagem: 'Deletado com sucesso' });
    } catch (erro) { res.status(400).json({ erro: erro.message }); }
});

// ==========================================
// ROTAS DE PRODUTOS (NOVO!)
// ==========================================
app.post('/produtos', async (req, res) => {
    try {
        const novoProduto = await Produto.create(req.body);
        res.status(201).json(novoProduto);
    } catch (erro) { res.status(400).json({ erro: erro.message }); }
});

app.get('/produtos', async (req, res) => {
    try {
        const lista = await Produto.find();
        res.status(200).json(lista);
    } catch (erro) { res.status(500).json({ erro: erro.message }); }
});

app.put('/produtos/:id', async (req, res) => {
    try {
        const atualizado = await Produto.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.status(200).json(atualizado);
    } catch (erro) { res.status(400).json({ erro: erro.message }); }
});

app.delete('/produtos/:id', async (req, res) => {
    try {
        await Produto.findByIdAndDelete(req.params.id);
        res.status(200).json({ mensagem: 'Deletado com sucesso' });
    } catch (erro) { res.status(400).json({ erro: erro.message }); }
});

// 3. LIGANDO O SERVIDOR
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Servidor rodando com sucesso na porta ${PORT}`));