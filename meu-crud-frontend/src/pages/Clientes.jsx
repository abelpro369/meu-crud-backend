import { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode';

function Clientes() {
  const [clientes, setClientes] = useState([]);
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [telefone, setTelefone] = useState('');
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
    carregarClientes();
  }, []);

  const carregarClientes = async () => {
    try {
      const res = await axios.get('http://localhost:5000/clientes');
      setClientes(res.data);
    } catch (erro) {
      console.log('Erro ao buscar clientes', erro);
    }
  };

  const cadastrarCliente = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/clientes', { nome, email, telefone });
      setNome(''); setEmail(''); setTelefone('');
      carregarClientes();
    } catch (erro) { 
      alert('Erro ao cadastrar cliente'); 
    }
  };

  const deletarCliente = async (id) => {
    if(window.confirm("Apagar este cliente?")) {
      await axios.delete(`http://localhost:5000/clientes/${id}`);
      carregarClientes();
    }
  };

  return (
    <div style={{ padding: '30px', fontFamily: 'Arial', backgroundColor: '#f9fafb', minHeight: '100vh' }}>
      
      {/* CABEÇALHO */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#fff', padding: '15px 25px', borderRadius: '10px', boxShadow: '0 2px 5px rgba(0,0,0,0.05)' }}>
        <h2 style={{ margin: 0, color: '#333' }}>Gerenciar Clientes 👥</h2>
        <Link to="/dashboard" style={{ padding: '8px 15px', backgroundColor: '#6c757d', color: 'white', textDecoration: 'none', borderRadius: '5px', fontWeight: 'bold' }}>
          Voltar ao Dashboard
        </Link>
      </div>

      <div style={{ display: 'flex', gap: '40px', marginTop: '30px' }}>
        
        {/* LADO ESQUERDO: Formulário */}
        <div style={{ flex: 1, backgroundColor: '#fff', padding: '25px', borderRadius: '10px', boxShadow: '0 2px 5px rgba(0,0,0,0.05)' }}>
          {nivelUsuario === 'admin' ? (
            <>
              <h3 style={{ marginTop: 0 }}>Novo Cliente</h3>
              <form onSubmit={cadastrarCliente} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                <input type="text" placeholder="Nome do Cliente" value={nome} onChange={e => setNome(e.target.value)} required style={styles.input} />
                <input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required style={styles.input} />
                <input type="text" placeholder="Telefone" value={telefone} onChange={e => setTelefone(e.target.value)} required style={styles.input} />
                <button type="submit" style={styles.btnSalvar}>Salvar Cliente</button>
              </form>
            </>
          ) : (
            <>
              <h3 style={{ marginTop: 0 }}>Acesso Restrito 🚫</h3>
              <p style={{ color: '#666' }}>Apenas Administradores podem cadastrar clientes.</p>
            </>
          )}
        </div>

        {/* LADO DIREITO: Lista de Clientes */}
        <div style={{ flex: 2, backgroundColor: '#fff', padding: '25px', borderRadius: '10px', boxShadow: '0 2px 5px rgba(0,0,0,0.05)' }}>
          <h3 style={{ marginTop: 0 }}>Lista de Clientes</h3>
          {clientes.length === 0 ? (
            <p style={{ color: '#666' }}>Nenhum cliente cadastrado.</p>
          ) : (
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {clientes.map(cli => (
                <li key={cli._id} style={{ padding: '15px', borderBottom: '1px solid #eee', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <strong style={{ fontSize: '18px' }}>{cli.nome}</strong> <br/>
                    <small style={{ color: '#666' }}>{cli.email} | {cli.telefone}</small>
                  </div>
                  {nivelUsuario === 'admin' && (
                    <button onClick={() => deletarCliente(cli._id)} style={styles.btnExcluir}>Excluir</button>
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

const styles = {
  input: { padding: '12px', borderRadius: '5px', border: '1px solid #ddd' },
  btnSalvar: { padding: '12px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' },
  btnExcluir: { padding: '6px 12px', backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }
};

export default Clientes;