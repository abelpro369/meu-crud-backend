import { useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';

function Login() {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [mensagem, setMensagem] = useState('');
  const navigate = useNavigate();

  const fazerLogin = async (evento) => {
    evento.preventDefault();
    try {
      const resposta = await axios.post('http://localhost:5000/login', { email, senha });
      localStorage.setItem('token', resposta.data.token);
      navigate('/dashboard'); 
    } catch (erro) {
      setMensagem('❌ ' + erro.response.data.mensagem);
    }
  };

  return (
    <div style={{ display: 'flex', height: '100vh', fontFamily: 'Arial' }}>
      
      {/* LADO ESQUERDO: Painel Informativo */}
      <div style={{ flex: 1, backgroundColor: '#007BFF', color: 'white', padding: '50px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <h1 style={{ fontSize: '42px', marginBottom: '20px' }}>Sistema de Gestão</h1>
        <p style={{ fontSize: '18px', lineHeight: '1.6', marginBottom: '30px', opacity: 0.9 }}>
          Bem-vindo! Este é um sistema para gerenciamento de Produtos, Clientes e Usuários. 
          Conheça nossos níveis de permissão:
        </p>

        <div style={{ backgroundColor: 'rgba(255,255,255,0.1)', padding: '20px', borderRadius: '10px', marginBottom: '15px' }}>
          <h3 style={{ margin: '0 0 10px 0' }}>👤 Usuário Comum</h3>
          <p style={{ margin: 0, opacity: 0.8 }}>Tem acesso básico. Pode apenas visualizar as listas, sem poder cadastrar ou excluir nada.</p>
        </div>

        <div style={{ backgroundColor: 'rgba(255,255,255,0.1)', padding: '20px', borderRadius: '10px', marginBottom: '15px' }}>
          <h3 style={{ margin: '0 0 10px 0' }}>🛠️ Administrador (Admin)</h3>
          <p style={{ margin: 0, opacity: 0.8 }}>Gerencia o negócio. Pode cadastrar e excluir Produtos e Clientes do sistema livremente.</p>
        </div>

        <div style={{ backgroundColor: 'rgba(255,255,255,0.1)', padding: '20px', borderRadius: '10px' }}>
          <h3 style={{ margin: '0 0 10px 0' }}>👑 Super User</h3>
          <p style={{ margin: 0, opacity: 0.8 }}>Tem controle total. Possui todos os poderes do Admin e é o único que pode excluir outras contas de Usuários.</p>
        </div>
      </div>

      {/* LADO DIREITO: Formulário de Login */}
      <div style={{ flex: 1, backgroundColor: '#f4f7f6', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <div style={{ backgroundColor: 'white', padding: '40px', borderRadius: '10px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', width: '380px', textAlign: 'center' }}>
          <h2 style={{ color: '#333', marginTop: 0 }}>Acessar o Sistema</h2>
          <p style={{ color: '#666', marginBottom: '25px' }}>Insira suas credenciais para continuar</p>
          
          <form onSubmit={fazerLogin} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <input type="email" placeholder="Seu email" value={email} onChange={e => setEmail(e.target.value)} required style={{ padding: '12px', borderRadius: '5px', border: '1px solid #ccc', fontSize: '16px' }} />
            <input type="password" placeholder="Sua senha" value={senha} onChange={e => setSenha(e.target.value)} required style={{ padding: '12px', borderRadius: '5px', border: '1px solid #ccc', fontSize: '16px' }} />
            <button type="submit" style={{ padding: '12px', backgroundColor: '#007BFF', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', fontSize: '16px', fontWeight: 'bold' }}>Entrar</button>
          </form>
          
          <h4 style={{ color: '#d9534f', marginTop: '15px' }}>{mensagem}</h4>
          
          <p style={{ marginTop: '20px', color: '#666' }}>
            Não tem uma conta? <Link to="/cadastro" style={{ color: '#007BFF', textDecoration: 'none', fontWeight: 'bold' }}>Cadastre-se aqui</Link>
          </p>
        </div>
      </div>

    </div>
  );
}

export default Login;