// ===============================================
// Variável de Estado (Simulação de Banco de Dados)
// O array começa vazio.
// ===============================================
let tarefas = [];
let nextTaskId = 1;


// ===============================================
// Lógica de Navegação e Inicialização
// ===============================================

/**
 * Alterna a visibilidade das telas.
 */
function mostrarTela(telaId) {
    document.querySelectorAll(".tela").forEach(t => t.classList.remove("ativa"));
    const telaAtiva = document.getElementById(telaId);
    if (telaAtiva) {
        telaAtiva.classList.add("ativa");
    }
}

/**
 * Inicializa a aplicação ao carregar a página.
 */
document.addEventListener('DOMContentLoaded', () => {
    // Garante que a tela Kanban seja a primeira a ser exibida
    mostrarTela('kanban'); 
    carregarTarefasIniciais(); // Inicia com o board vazio
    configurarEventosFormulario();
});

/**
 * Inicia o array de tarefas vazio.
 */
function carregarTarefasIniciais() {
    tarefas = [];
    nextTaskId = 1; // Reseta o contador de ID
    renderizarTarefas();
}


// ===============================================
// Lógica do Kanban Board (Renderização)
// ===============================================

/**
 * Cria a estrutura HTML de um Card de Tarefa.
 */
function criarCardTarefaHTML(tarefa) {
    // Adiciona o botão de 3 pontinhos que aciona a tela de detalhes (Figura 2)
    return `
        <div class="task-card" data-id="${tarefa.id}"> 
            <button class="task-menu-btn" onclick="showTaskDetails(${tarefa.id})">...</button> 
            
            <h3>${tarefa.titulo}</h3>
            <p>Prioridade: ${tarefa.prioridade}</p>
            <p>Status: ${tarefa.status}</p>
        </div>
    `;
}

/**
 * Renderiza todas as tarefas nas suas respectivas colunas, limpando o board primeiro.
 */
function renderizarTarefas() {
    const board = document.querySelector('.kanban-board');
    if (!board) return;

    // Limpa o conteúdo de todas as colunas, mantendo apenas o <h2>
    const colunas = board.querySelectorAll('.column');
    colunas.forEach(coluna => {
        const titulo = coluna.querySelector('h2').outerHTML;
        coluna.innerHTML = titulo;
    });
    
    // Define os containers das colunas
    const aFazerContainer = document.querySelector('#kanban .column:nth-child(1)');
    const emAndamentoContainer = document.querySelector('#kanban .column:nth-child(2)');
    const prontoContainer = document.querySelector('#kanban .column:nth-child(3)');

    tarefas.forEach(tarefa => {
        const cardHTML = criarCardTarefaHTML(tarefa);
        
        if (tarefa.status === 'A Fazer') {
            aFazerContainer.innerHTML += cardHTML;
        } else if (tarefa.status === 'Em Andamento') {
            emAndamentoContainer.innerHTML += cardHTML;
        } else if (tarefa.status === 'Pronto') {
            prontoContainer.innerHTML += cardHTML;
        }
    });
}


// ===============================================
// Lógica de Formulários (Nova Tarefa e Novo Usuário)
// ===============================================

/**
 * Adiciona uma nova tarefa à lista.
 */
function adicionarNovaTarefa(titulo, descricao, dataEntrega, prioridade, status) {
    const novaTarefa = {
        id: nextTaskId++, 
        titulo: titulo,
        descricao: descricao,
        dataEntrega: dataEntrega,
        prioridade: prioridade,
        status: status,
        abertoPor: "José da Silva", // Simulação
        responsavel: "André Torres" // Simulação
    };

    tarefas.push(novaTarefa);
    renderizarTarefas();
    mostrarTela('kanban');
    console.log("Nova Tarefa Criada:", novaTarefa);
    alert(`Tarefa "${titulo}" criada com sucesso no status "${status}"!`);
}

/**
 * Configura o evento de submit para os formulários.
 */
function configurarEventosFormulario() {
    const formNovaTarefa = document.querySelector('#novaTarefa form');
    const formNovoUsuario = document.querySelector('#novoUsuario form');

    // 1. Evento para o formulário de Nova Tarefa
    formNovaTarefa.addEventListener('submit', function(event) {
        event.preventDefault();
        
        // Captura os valores dos inputs
        const titulo = this.querySelector('input[name="titulo"]').value;
        const descricao = this.querySelector('textarea[name="descricao"]').value;
        const dataEntrega = this.querySelector('input[name="dataEntrega"]').value;
        const prioridade = this.querySelector('select[name="prioridade"]').value;
        const status = this.querySelector('select[name="status"]').value; // Status inicial
        
        if (titulo && descricao && dataEntrega && prioridade && status) {
            adicionarNovaTarefa(titulo, descricao, dataEntrega, prioridade, status); 
            this.reset();
        } else {
            alert('Por favor, preencha todos os campos obrigatórios da tarefa.');
        }
    });

    // 2. Evento para o formulário de Novo Usuário (Simulação)
    formNovoUsuario.addEventListener('submit', function(event) {
        event.preventDefault(); 
        const nome = this.querySelector('input[name="nomeUsuario"]').value;
        alert(`Usuário "${nome}" criado com sucesso (Simulação)!`);
        this.reset();
        mostrarTela('kanban');
    });
}

// ===============================================
// Lógica do Modal de Detalhes da Tarefa (Figura 2)
// ===============================================

/**
 * Mostra o modal de detalhes da tarefa (Figura 2) preenchido com dados.
 */
function showTaskDetails(taskId) {
    const tarefa = tarefas.find(t => t.id === taskId);
    const modal = document.getElementById('task-details-modal');

    if (tarefa && modal) {
        // Preenche os campos do modal com os dados da tarefa
        document.getElementById('modal-titulo').value = tarefa.titulo;
        document.getElementById('modal-id').value = tarefa.id.toString().padStart(6, '0');
        document.getElementById('modal-prioridade').value = tarefa.prioridade;
        document.getElementById('modal-aberto-por').value = tarefa.abertoPor;
        document.getElementById('modal-responsavel').value = tarefa.responsavel;
        document.getElementById('modal-status').value = tarefa.status;
        
        // Salva o ID da tarefa no modal para uso na edição/exclusão
        modal.setAttribute('data-current-task-id', taskId);
        
        modal.style.display = 'flex'; // Usa flex para centralizar
    } else {
        alert('Tarefa não encontrada ou modal ausente.');
    }
}

/**
 * Esconde o modal de detalhes da tarefa.
 */
function hideTaskDetails() {
    document.getElementById('task-details-modal').style.display = 'none';
}

/**
 * Simula o clique no botão 'editar', que leva para a tela de Nova Tarefa.
 */
function editarTarefa() {
    hideTaskDetails();
    // Em um sistema real, aqui você carregaria os dados para edição
    mostrarTela('novaTarefa');
    alert('Simulando a abertura da tela de edição com os dados da tarefa selecionada. Os campos estariam preenchidos aqui.');
}