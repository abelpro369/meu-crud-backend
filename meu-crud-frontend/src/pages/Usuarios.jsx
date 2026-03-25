import { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode';

function Usuarios() {
  const [usuarios, setUsuarios] = useState([]);
  const [nivelUsuario, setNivelUsuario] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) return navigate('/login');
    
    try {
      const cracha = jwtDecode(token);
      setNivelUsuario(cracha.nivelAcesso);
    } catch (e) { 
      navigate('/login'); 
    }
    carregarUsuarios();
  }, []);

  const carregarUsuarios = async () => {
    try {
      const res = await axios.get('http://localhost:5000/usuarios');
      setUsuarios(res.data);
    } catch (erro) {
      console.log('Erro ao buscar usuários', erro);
    }
  };

  const deletarUsuario = async (id) => {
    if(window.confirm("Atenção: Tem certeza que deseja apagar este usuário definitivamente?")) {
      try {
        await axios.delete(`http://localhost:5000/usuarios/${id}`);
        carregarUsuarios(); // Atualiza a lista na hora
      } catch (erro) {
        alert('Erro ao apagar usuário.');
      }
    }
  };

  return (
    <div style={{ padding: '30px', fontFamily: 'Arial', backgroundColor: '#f9fafb', minHeight: '100vh' }}>
      
      {/* CABEÇALHO */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#fff', padding: '15px 25px', borderRadius: '10px', boxShadow: '0 2px 5px rgba(0,0,0,0.05)' }}>
        <h2 style={{ margin: 0, color: '#333' }}>Gerenciar Usuários 🔐</h2>
        <Link to="/dashboard" style={{ padding: '8px 15px', backgroundColor: '#6c757d', color: 'white', textDecoration: 'none', borderRadius: '5px', fontWeight: 'bold' }}>
          Voltar ao Dashboard
        </Link>
      </div>

      <div style={{ marginTop: '30px', backgroundColor: '#fff', padding: '25px', borderRadius: '10px', boxShadow: '0 2px 5px rgba(0,0,0,0.05)' }}>
        
        {/* AVISO PARA QUEM NÃO É SUPER USER */}
        {nivelUsuario !== 'superuser' && (
          <div style={{ padding: '15px', backgroundColor: '#fff3cd', color: '#856404', borderRadius: '5px', marginBottom: '20px', border: '1px solid #ffeeba' }}>
            <strong>Aviso:</strong> Você não é um Super User. Você pode ver a lista, mas não tem permissão para excluir usuários.
          </div>
        )}

        <h3 style={{ marginTop: 0 }}>Usuários do Sistema</h3>
        {usuarios.length === 0 ? (
          <p style={{ color: '#666' }}>Nenhum usuário encontrado.</p>
        ) : (
          <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
            {usuarios.map(user => (
              <li key={user._id} style={{ padding: '15px', borderBottom: '1px solid #eee', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <strong style={{ fontSize: '18px' }}>{user.nome}</strong> <br/>
                  <small style={{ color: '#666' }}>Email: {user.email} | Nível: <span style={{ fontWeight: 'bold', color: user.nivelAcesso === 'superuser' ? '#dc3545' : '#007bff' }}>{user.nivelAcesso ? user.nivelAcesso.toUpperCase() : 'COMUM'}</span></small>
                </div>
                
                {/* O Botão de excluir SÓ aparece para o superuser */}
                {nivelUsuario === 'superuser' && (
                  <button onClick={() => deletarUsuario(user._id)} style={{ padding: '6px 12px', backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>Excluir Conta</button>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default Usuarios;