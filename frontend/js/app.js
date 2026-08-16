// ============================================================
// Logica principal do sistema (dashboard + CRUDs).
// ============================================================

// Protege a pagina: sem token, volta ao login.
if (!pegarToken()) window.location.href = 'index.html';

// Mostra o nome do usuario logado.
const usuario = pegarUsuario();
if (usuario) document.getElementById('nome-usuario').textContent = 'Ola, ' + usuario.nome;

// Guarda a lista de categorias/produtos em memoria (usada nos selects).
let categoriasCache = [];
let produtosCache = [];

// Estado do modal: qual formulario esta aberto e qual id edita.
let modalTipo = null; // 'produto' | 'categoria' | 'movimentacao'
let modalId = null;   // id em edicao (null = novo)

// ---------- Mensagens ----------
function aviso(texto, tipo = 'sucesso') {
  const m = document.getElementById('mensagem');
  m.textContent = texto;
  m.className = 'mensagem ' + tipo;
  setTimeout(() => { m.className = 'mensagem'; }, 4000);
}

// ---------- Navegacao por abas ----------
function trocarAba(id, botao) {
  document.querySelectorAll('.secao').forEach(s => s.classList.remove('ativa'));
  document.querySelectorAll('nav.abas button').forEach(b => b.classList.remove('ativa'));
  document.getElementById(id).classList.add('ativa');
  botao.classList.add('ativa');

  if (id === 'dashboard') carregarDashboard();
  if (id === 'produtos') carregarProdutos();
  if (id === 'categorias') carregarCategorias();
  if (id === 'movimentacoes') carregarMovimentacoes();
}

// ---------- Modal ----------
function abrirModal(titulo, htmlForm) {
  document.getElementById('modal-titulo').textContent = titulo;
  document.getElementById('modal-form').innerHTML = htmlForm;
  document.getElementById('modal-fundo').classList.add('aberto');
}
function fecharModal() {
  document.getElementById('modal-fundo').classList.remove('aberto');
  modalTipo = null; modalId = null;
}
function moeda(v) {
  return Number(v).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

// ============================================================
// DASHBOARD
// ============================================================
async function carregarDashboard() {
  try {
    const d = await http.get('/movimentacoes/dashboard');
    document.getElementById('c-produtos').textContent = d.total_produtos;
    document.getElementById('c-categorias').textContent = d.total_categorias;
    document.getElementById('c-itens').textContent = d.itens_em_estoque;
    document.getElementById('c-valor').textContent = moeda(d.valor_total_estoque);

    const tbody = document.getElementById('tabela-alertas');
    if (!d.produtos_abaixo_minimo.length) {
      tbody.innerHTML = '<tr><td colspan="4" class="vazio">Nenhum produto abaixo do minimo. 👍</td></tr>';
    } else {
      tbody.innerHTML = d.produtos_abaixo_minimo.map(p => `
        <tr>
          <td>${p.nome}</td>
          <td>${p.quantidade}</td>
          <td>${p.estoque_minimo}</td>
          <td><span class="tag tag-baixo">Repor</span></td>
        </tr>`).join('');
    }
  } catch (e) { aviso(e.message, 'erro'); }
}

// ============================================================
// CATEGORIAS
// ============================================================
async function carregarCategorias() {
  try {
    categoriasCache = await http.get('/categorias');
    const tbody = document.getElementById('tabela-categorias');
    if (!categoriasCache.length) {
      tbody.innerHTML = '<tr><td colspan="3" class="vazio">Nenhuma categoria cadastrada.</td></tr>';
      return;
    }
    tbody.innerHTML = categoriasCache.map(c => `
      <tr>
        <td>${c.nome}</td>
        <td>${c.descricao || '-'}</td>
        <td class="acoes">
          <button class="btn btn-pequeno" onclick="abrirFormCategoria(${c.id})">Editar</button>
          <button class="btn btn-perigo btn-pequeno" onclick="excluirCategoria(${c.id})">Excluir</button>
        </td>
      </tr>`).join('');
  } catch (e) { aviso(e.message, 'erro'); }
}

function abrirFormCategoria(id = null) {
  modalTipo = 'categoria'; modalId = id;
  const cat = id ? categoriasCache.find(c => c.id === id) : {};
  abrirModal(id ? 'Editar categoria' : 'Nova categoria', `
    <div class="form-linha">
      <label>Nome *</label>
      <input id="f-nome" value="${cat.nome || ''}">
    </div>
    <div class="form-linha">
      <label>Descricao</label>
      <input id="f-descricao" value="${cat.descricao || ''}">
    </div>
  `);
}

async function salvarCategoria() {
  const corpo = {
    nome: document.getElementById('f-nome').value.trim(),
    descricao: document.getElementById('f-descricao').value.trim()
  };
  if (!corpo.nome) return aviso('Informe o nome da categoria.', 'erro');

  if (modalId) await http.put('/categorias/' + modalId, corpo);
  else await http.post('/categorias', corpo);

  fecharModal();
  aviso('Categoria salva com sucesso.');
  carregarCategorias();
}

async function excluirCategoria(id) {
  if (!confirm('Excluir esta categoria?')) return;
  try {
    await http.del('/categorias/' + id);
    aviso('Categoria excluida.');
    carregarCategorias();
  } catch (e) { aviso(e.message, 'erro'); }
}
