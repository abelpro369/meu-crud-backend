import { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode';

function Dashboard() {
  const [produtos, setProdutos] = useState([]);
  const [clientes, setClientes] = useState([]);   
  const [usuarios, setUsuarios] = useState([]);   
  
  const [nome, setNome] = useState('');
  const [preco, setPreco] = useState('');
  const [nivelUsuario, setNivelUsuario] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) return navigate('/login');

    try {
      const cracha = jwtDecode(token);
      setNivelUsuario(cracha.nivelAcesso);
    } catch (erro) {
      navigate('/login');
    }
    carregarDadosResumo();
  }, []);

  const carregarDadosResumo = async () => {
    try {
      const resP = await axios.get('http://localhost:5000/produtos');
      setProdutos(resP.data);
      const resC = await axios.get('http://localhost:5000/clientes');
      setClientes(resC.data);
      const resU = await axios.get('http://localhost:5000/usuarios');
      setUsuarios(resU.data);
    } catch (erro) {
      console.log('Erro', erro);
    }
  };

  const cadastrarProduto = async (evento) => {
    evento.preventDefault();
    try {
      await axios.post('http://localhost:5000/produtos', { nome, preco: Number(preco) });
      setNome(''); setPreco('');
      carregarDadosResumo(); 
    } catch (erro) { alert('Erro ao cadastrar produto!'); }
  };

  const deletarProduto = async (id) => {
    if(window.confirm("Apagar este produto?")) {
      await axios.delete(`http://localhost:5000/produtos/${id}`);
      carregarDadosResumo();
    }
  };

  const sair = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <div style={{ padding: '30px', fontFamily: 'Arial', backgroundColor: '#f9fafb', minHeight: '100vh' }}>
      
      {/* CABEÇALHO */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#fff', padding: '15px 25px', borderRadius: '10px', boxShadow: '0 2px 5px rgba(0,0,0,0.05)' }}>
        <h2 style={{ margin: 0, color: '#333' }}>Painel de Controle 📊</h2>
        <div>
          <span style={{ marginRight: '20px', fontWeight: 'bold', color: '#007BFF', backgroundColor: '#e6f2ff', padding: '5px 10px', borderRadius: '5px' }}>
            Nível: {nivelUsuario.toUpperCase()}
          </span>
          <button onClick={sair} style={{ padding: '8px 15px', backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' }}>Sair</button>
        </div>
      </div>

      {/* BANNER DE INSTRUÇÕES (NOVO) */}
      <div style={{ marginTop: '20px', padding: '20px', backgroundColor: '#e2e3e5', color: '#383d41', borderRadius: '10px', borderLeft: '5px solid #6c757d' }}>
        <strong>Bem-vindo ao seu Workspace!</strong> <br/>
        Aqui é o coração do sistema. Nos cartões coloridos abaixo, você tem uma visão geral dos números do negócio. 
        <strong> Clique no cartão de Clientes ou de Usuários para ir para a tela de gerenciamento específica deles.</strong> Abaixo dos cartões, você pode gerenciar os Produtos.
      </div>

      {/* CARDS DE RESUMO CLICÁVEIS */}
      <div style={{ display: 'flex', gap: '20px', marginTop: '20px', marginBottom: '30px' }}>
        <div style={{ flex: 1, backgroundColor: '#fff', padding: '20px', borderRadius: '10px', borderLeft: '5px solid #28a745', boxShadow: '0 2px 5px rgba(0,0,0,0.05)' }}>
          <h4 style={{ margin: 0, color: '#666' }}>Total de Produtos</h4>
          <h1 style={{ margin: '10px 0 0 0', color: '#333', fontSize: '36px' }}>{produtos.length}</h1>
        </div>

        <div onClick={() => navigate('/clientes')} style={{ flex: 1, backgroundColor: '#fff', padding: '20px', borderRadius: '10px', borderLeft: '5px solid #ffc107', boxShadow: '0 2px 5px rgba(0,0,0,0.05)', cursor: 'pointer', transition: '0.2s' }}>
          <h4 style={{ margin: 0, color: '#666' }}>Clientes Cadastrados</h4>
          <h1 style={{ margin: '10px 0 0 0', color: '#333', fontSize: '36px' }}>{clientes.length}</h1>
        </div>

        <div onClick={() => navigate('/usuarios')} style={{ flex: 1, backgroundColor: '#fff', padding: '20px', borderRadius: '10px', borderLeft: '5px solid #17a2b8', boxShadow: '0 2px 5px rgba(0,0,0,0.05)', cursor: 'pointer' }}>
          <h4 style={{ margin: 0, color: '#666' }}>Usuários no Sistema</h4>
          <h1 style={{ margin: '10px 0 0 0', color: '#333', fontSize: '36px' }}>{usuarios.length}</h1>
        </div>
      </div>

      <hr style={{ border: 'none', borderTop: '1px solid #ddd', marginBottom: '30px' }} />

      {/* ÁREA DE PRODUTOS */}
      <div style={{ display: 'flex', gap: '40px' }}>
        <div style={{ flex: 1, backgroundColor: '#fff', padding: '25px', borderRadius: '10px', boxShadow: '0 2px 5px rgba(0,0,0,0.05)' }}>
          {nivelUsuario === 'admin' || nivelUsuario === 'superuser' ? (
            <>
              <h3 style={{ marginTop: 0 }}>Cadastrar Novo Produto</h3>
              <form onSubmit={cadastrarProduto} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                <input type="text" placeholder="Nome do Produto" value={nome} onChange={e => setNome(e.target.value)} required style={{ padding: '12px', borderRadius: '5px', border: '1px solid #ddd' }} />
                <input type="number" placeholder="Preço (R$)" value={preco} onChange={e => setPreco(e.target.value)} required style={{ padding: '12px', borderRadius: '5px', border: '1px solid #ddd' }} />
                <button type="submit" style={{ padding: '12px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' }}>Salvar Produto</button>
              </form>
            </>
          ) : (
            <>
              <h3 style={{ marginTop: 0 }}>Acesso Restrito 🚫</h3>
              <p style={{ color: '#666' }}>Apenas Administradores podem cadastrar novos produtos.</p>
            </>
          )}
        </div>

        <div style={{ flex: 2, backgroundColor: '#fff', padding: '25px', borderRadius: '10px', boxShadow: '0 2px 5px rgba(0,0,0,0.05)' }}>
          <h3 style={{ marginTop: 0 }}>Lista de Produtos</h3>
          {produtos.length === 0 ? (
            <p style={{ color: '#666' }}>Nenhum produto cadastrado.</p>
          ) : (
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {produtos.map(produto => (
                <li key={produto._id} style={{ padding: '15px', borderBottom: '1px solid #eee', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <strong style={{ fontSize: '18px' }}>{produto.nome}</strong>
                  <div>
                    <span style={{ color: '#28a745', fontWeight: 'bold', fontSize: '18px', marginRight: '20px' }}>R$ {produto.preco}</span>
                    {(nivelUsuario === 'admin' || nivelUsuario === 'superuser') && (
                      <button onClick={() => deletarProduto(produto._id)} style={{ padding: '6px 12px', backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>Excluir</button>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

    </div>
  );
}

export default Dashboard;