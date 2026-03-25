const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    nome: {
        type: String,
        required: true 
    },
    email: {
        type: String,
        required: true,
        unique: true 
    },
    senha: {
        type: String,
        required: true
    },
    nivelAcesso: {
        type: String,
        enum: ['comum', 'admin', 'superuser'], 
        default: 'comum' 
    }
}, { timestamps: true }); 

module.exports = mongoose.model('User', userSchema);
