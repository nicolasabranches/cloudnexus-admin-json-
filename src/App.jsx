import React, { useState, useEffect } from 'react';
import { Package, PlusCircle, Layers, DollarSign, Tag } from 'lucide-react';
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  // Estados da aplicação (Requisito: useState)
  const [produtos, setProdutos] = useState([]);
  const [nome, setNome] = useState('');
  const [categoria, setCategoria] = useState('');
  const [preco, setPreco] = useState('');

  const API_URL = 'http://localhost:5000/produtos';

  // Função para buscar dados da API Fake (Requisito: fetch + useEffect)
  const carregarProdutos = async () => {
    try {
      const response = await fetch(API_URL);
      const data = await response.json();
      setProdutos(data);
    } catch (error) {
      console.error("Erro ao buscar produtos:", error);
    }
  };

  useEffect(() => {
    carregarProdutos();
  }, []);

  // Função para cadastrar um novo produto (Requisito: POST)
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validação simples dos 3 campos
    if (!nome || !categoria || !preco) {
      alert("Por favor, preencha todos os campos!");
      return;
    }

    const novoProduto = {
      nome,
      categoria,
      preco: parseFloat(preco).toFixed(2)
    };

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(novoProduto),
      });

      if (response.ok) {
        // Limpa os campos do formulário
        setNome('');
        setCategoria('');
        setPreco('');
        // Atualiza a lista automaticamente na tela (Requisito Obrigatório)
        carregarProdutos();
      }
    } catch (error) {
      console.error("Erro ao cadastrar produto:", error);
    }
  };

  return (
    <div className="bg-light min-vh-100">
      {/* Navbar Institucional */}
      <nav className="navbar navbar-dark bg-dark shadow-sm">
        <div className="container">
          <span className="navbar-brand mb-0 h1 d-flex align-items-center gap-2">
            <Package size={24} className="text-info" />
            CloudNexus <span className="badge bg-info text-dark text-uppercase fs-6">Admin</span>
          </span>
          <span className="text-muted small">Painel de Controle v2.0</span>
        </div>
      </nav>

      <div className="container py-5">
        <div className="row g-4">
          
          {/* Coluna 1: Formulário de Cadastro (Mínimo 3 campos) */}
          <div className="col-lg-5">
            <div className="card border-0 shadow-sm rounded-3">
              <div className="card-header bg-white border-0 pt-4 px-4">
                <h5 className="card-title m-0 fw-bold d-flex align-items-center gap-2">
                  <PlusCircle size={20} className="text-primary" />
                  Novo Produto Cloud
                </h5>
                <p className="text-muted small m-0">Adicione novas soluções ao catálogo global.</p>
              </div>
              <div className="card-body p-4">
                <form onSubmit={handleSubmit}>
                  
                  {/* Campo 1: Nome */}
                  <div className="mb-3">
                    <label className="form-label fw-semibold text-secondary">Nome do Produto</label>
                    <div className="input-group">
                      <span className="input-group-text bg-light text-muted"><Tag size={18} /></span>
                      <input 
                        type="text" 
                        className="form-control" 
                        placeholder="Ex: Servidor Dedicado v3"
                        value={nome}
                        onChange={(e) => setNome(e.target.value)}
                      />
                    </div>
                  </div>

                  {/* Campo 2: Categoria */}
                  <div className="mb-3">
                    <label className="form-label fw-semibold text-secondary">Categoria</label>
                    <div className="input-group">
                      <span className="input-group-text bg-light text-muted"><Layers size={18} /></span>
                      <select 
                        className="form-select"
                        value={categoria}
                        onChange={(e) => setCategoria(e.target.value)}
                      >
                        <option value="">Selecione uma categoria...</option>
                        <option value="Infraestrutura">Infraestrutura</option>
                        <option value="Segurança">Segurança</option>
                        <option value="Banco de Dados">Banco de Dados</option>
                        <option value="Inteligência Artificial">Inteligência Artificial</option>
                      </select>
                    </div>
                  </div>

                  {/* Campo 3: Preço */}
                  <div className="mb-4">
                    <label className="form-label fw-semibold text-secondary">Preço Mensal</label>
                    <div className="input-group">
                      <span className="input-group-text bg-light text-muted"><DollarSign size={18} /></span>
                      <input 
                        type="number" 
                        step="0.01"
                        className="form-control" 
                        placeholder="0.00"
                        value={preco}
                        onChange={(e) => setPreco(e.target.value)}
                      />
                    </div>
                  </div>

                  <button type="submit" className="btn btn-primary w-100 fw-bold py-2 shadow-sm">
                    Cadastrar no Sistema
                  </button>
                </form>
              </div>
            </div>
          </div>

          {/* Coluna 2: Listagem de Dados da API */}
          <div className="col-lg-7">
            <div className="card border-0 shadow-sm rounded-3">
              <div className="card-header bg-white border-0 pt-4 px-4 d-flex justify-content-between align-items-center">
                <div>
                  <h5 className="card-title m-0 fw-bold">Produtos Ativos</h5>
                  <p className="text-muted small m-0">Catálogo atualizado via API em tempo real.</p>
                </div>
                <span className="badge bg-secondary rounded-pill">{produtos.length} itens</span>
              </div>
              <div className="card-body p-4">
                
                {produtos.length === 0 ? (
                  <div className="text-center py-5 text-muted">
                    <p className="m-0">Nenhum produto encontrado na API local.</p>
                  </div>
                ) : (
                  <div className="table-responsive">
                    <table className="table table-hover align-middle">
                      <thead className="table-light">
                        <tr>
                          <th>ID</th>
                          <th>Produto</th>
                          <th>Categoria</th>
                          <th className="text-end">Preço /mês</th>
                        </tr>
                      </thead>
                      <tbody>
                        {produtos.map((prod) => (
                          <tr key={prod.id}>
                            <td className="text-muted small">#{prod.id}</td>
                            <td><strong className="text-dark">{prod.nome}</strong></td>
                            <td>
                              <span className="badge bg-light text-dark border">
                                {prod.categoria}
                              </span>
                            </td>
                            <td className="text-end fw-bold text-success">
                              R$ {prod.preco}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default App;