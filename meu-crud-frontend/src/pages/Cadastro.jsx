import { useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

function Cadastro() {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [mensagem, setMensagem] = useState('');

  const fazerCadastro = async (evento) => {
    evento.preventDefault();
    try {
      // Mandamos 'comum' direto no código, o usuário não escolhe mais!
      await axios.post('http://localhost:5000/usuarios', { 
        nome, email, senha, nivelAcesso: 'comum' 
      });
      setMensagem('✅ Conta criada com sucesso! Faça login.');
      setNome(''); setEmail(''); setSenha('');
    } catch (erro) {
      setMensagem('❌ Erro ao criar conta. Email já existe?');
    }
  };

  return (
    <div style={{ height: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center', backgroundColor: '#f4f7f6', fontFamily: 'Arial' }}>
      <div style={{ backgroundColor: 'white', padding: '40px', borderRadius: '10px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', width: '350px', textAlign: 'center' }}>
        <h2 style={{ color: '#333', marginTop: 0 }}>Criar Conta 🚀</h2>
        <p style={{ color: '#666', marginBottom: '20px' }}>Cadastre-se para acessar o sistema.</p>
        
        <form onSubmit={fazerCadastro} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          <input type="text" placeholder="Seu Nome" value={nome} onChange={e => setNome(e.target.value)} required style={{ padding: '12px', borderRadius: '5px', border: '1px solid #ccc', outline: 'none', fontSize: '16px' }} />
          <input type="email" placeholder="Seu email" value={email} onChange={e => setEmail(e.target.value)} required style={{ padding: '12px', borderRadius: '5px', border: '1px solid #ccc', outline: 'none', fontSize: '16px' }} />
          <input type="password" placeholder="Crie uma senha" value={senha} onChange={e => setSenha(e.target.value)} required style={{ padding: '12px', borderRadius: '5px', border: '1px solid #ccc', outline: 'none', fontSize: '16px' }} />
          
          <button type="submit" style={{ padding: '12px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', fontSize: '16px', fontWeight: 'bold' }}>Cadastrar</button>
        </form>
        
        <h4 style={{ color: '#28a745', marginTop: '15px' }}>{mensagem}</h4>
        
        <p style={{ marginTop: '20px', color: '#666' }}>
          Já tem conta? <Link to="/login" style={{ color: '#007BFF', textDecoration: 'none', fontWeight: 'bold' }}>Faça Login</Link>
        </p>
      </div>
    </div>
  );
}

export default Cadastro;