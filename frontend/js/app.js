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
