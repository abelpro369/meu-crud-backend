const mongoose = require('mongoose');

const clienteSchema = new mongoose.Schema({
    nome: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true // Garante que não teremos dois clientes com o mesmo email
    },
    telefone: {
        type: String
    },
    endereco: {
        type: String
    }
}, { timestamps: true });

module.exports = mongoose.model('Cliente', clienteSchema);