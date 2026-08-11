// Chave usada para salvar os alunos no localStorage do navegador
const STORAGE_KEY = 'destrava_crm_alunos';

// Carrega alunos salvos ou começa com lista vazia
let alunos = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

// Referências aos elementos do DOM
const form = document.getElementById('form-aluno');
const listaEl = document.getElementById('lista-alunos');
const filtroEl = document.getElementById('filtro');
const contadorEl = document.getElementById('contador');

// Salva o array de alunos no localStorage
function salvar() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(alunos));
}

// Gera um ID único simples baseado em timestamp
function gerarId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
}

// Formata a data de cadastro para exibição
function formatarData(iso) {
  return new Date(iso).toLocaleDateString('pt-BR', {
    day: '2-digit', month: '2-digit', year: 'numeric'
  });
}

// Renderiza a lista de alunos na tela conforme filtro ativo
function renderizar() {
  const filtro = filtroEl.value;
  const visiveis = filtro === 'todos'
    ? alunos
    : alunos.filter(a => a.interesse === filtro);

  contadorEl.textContent = visiveis.length;

  if (visiveis.length === 0) {
    listaEl.innerHTML = '<p class="empty-state">Nenhum aluno encontrado.</p>';
    return;
  }

  listaEl.innerHTML = visiveis.map(aluno => `
    <div class="aluno-card ${aluno.contatado ? 'contatado' : ''}" data-id="${aluno.id}">
      <div class="aluno-info">
        <div class="aluno-nome">${aluno.nome}</div>
        <div class="aluno-meta">
          <span>${aluno.email}</span>
          ${aluno.telefone ? `<span>${aluno.telefone}</span>` : ''}
          <span>Cadastrado em ${formatarData(aluno.criadoEm)}</span>
        </div>
        <span class="tag-interesse">${aluno.interesse}</span>
      </div>
      <div class="aluno-acoes">
        <button
          class="btn-contato ${aluno.contatado ? 'contatado' : 'nao-contatado'}"
          onclick="toggleContato('${aluno.id}')"
        >
          ${aluno.contatado ? '✓ Contatado' : '● Não contatado'}
        </button>
        <button class="btn-remover" onclick="remover('${aluno.id}')">Remover</button>
      </div>
    </div>
  `).join('');
}

// Cadastra um novo aluno a partir do formulário
form.addEventListener('submit', function (e) {
  e.preventDefault();

  const novoAluno = {
    id: gerarId(),
    nome: document.getElementById('nome').value.trim(),
    email: document.getElementById('email').value.trim(),
    telefone: document.getElementById('telefone').value.trim(),
    interesse: document.getElementById('interesse').value,
    contatado: false,
    criadoEm: new Date().toISOString()
  };

  alunos.unshift(novoAluno); // insere no topo da lista
  salvar();
  renderizar();
  form.reset();
});

// Alterna o status de contato de um aluno
function toggleContato(id) {
  const aluno = alunos.find(a => a.id === id);
  if (aluno) {
    aluno.contatado = !aluno.contatado;
    salvar();
    renderizar();
  }
}

// Remove um aluno da lista
function remover(id) {
  alunos = alunos.filter(a => a.id !== id);
  salvar();
  renderizar();
}

// Atualiza lista quando o filtro muda
filtroEl.addEventListener('change', renderizar);

// Renderiza ao carregar a página
renderizar();
