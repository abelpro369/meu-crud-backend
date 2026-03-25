const mongoose = require('mongoose');

const produtoSchema = new mongoose.Schema({
    nome: {
        type: String,
        required: true
    },
    descricao: {
        type: String
    },
    preco: {
        type: Number, // Usamos Number porque é dinheiro/valor matemático
        required: true
    },
    quantidadeEstoque: {
        type: Number,
        default: 0 // Se ninguém preencher na hora de cadastrar, o estoque começa zerado
    }
}, { timestamps: true });

module.exports = mongoose.model('Produto', produtoSchema);