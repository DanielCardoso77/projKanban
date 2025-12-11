/* ============================================
   TROCAR DE TELAS
============================================ */
function mostrarTela(telaId) {
    const telas = document.querySelectorAll(".tela");
    telas.forEach(tela => tela.classList.remove("ativa"));

    const telaAtiva = document.getElementById(telaId);
    telaAtiva.classList.add("ativa");
}



/* ============================================
   LISTA DE TAREFAS
============================================ */
let tarefas = [];
let editandoId = null;



/* ============================================
   SALVAR TAREFA
============================================ */
document.getElementById("btnSalvar").addEventListener("click", function () {
    
    const titulo = document.getElementById("tituloTarefa").value.trim();
    const descricao = document.getElementById("descricaoTarefa").value.trim();
    const dataEntrega = document.getElementById("dataEntrega").value;
    const prioridade = document.getElementById("prioridade").value;
    const responsavel = document.getElementById("responsavel").value;
    const status = document.getElementById("statusTarefa").value;

    if (titulo === "") {
        alert("Digite um título para a tarefa.");
        return;
    }

    if (editandoId === null) {
        // Nova tarefa
        const novaTarefa = {
            id: Date.now(),
            titulo,
            descricao,
            dataEntrega,
            prioridade,
            responsavel,
            status
        };

        tarefas.push(novaTarefa);

    } else {
        // Editando tarefa existente
        const tarefa = tarefas.find(t => t.id === editandoId);
        tarefa.titulo = titulo;
        tarefa.descricao = descricao;
        tarefa.dataEntrega = dataEntrega;
        tarefa.prioridade = prioridade;
        tarefa.responsavel = responsavel;
        tarefa.status = status;
        editandoId = null;
    }

    limparFormulario();
    atualizarKanban();
    mostrarTela('kanban');
});



/* ============================================
   LIMPAR FORMULÁRIO
============================================ */
function limparFormulario() {
    document.getElementById("tituloTarefa").value = "";
    document.getElementById("descricaoTarefa").value = "";
    document.getElementById("dataEntrega").value = "";
    document.getElementById("prioridade").value = "Normal";
    document.getElementById("responsavel").value = "André Torres";
    document.getElementById("statusTarefa").value = "pendente";
}



/* ============================================
   ATUALIZA KANBAN
============================================ */
function atualizarKanban() {
    document.getElementById("listaPendente").innerHTML = "";
    document.getElementById("listaAndamento").innerHTML = "";
    document.getElementById("listaPronto").innerHTML = "";

    tarefas.forEach(tarefa => {
        const card = criarCardTarefa(tarefa);

        if (tarefa.status === "pendente") {
            document.getElementById("listaPendente").appendChild(card);
        } 
        else if (tarefa.status === "andamento") {
            document.getElementById("listaAndamento").appendChild(card);
        } 
        else if (tarefa.status === "pronto") {
            document.getElementById("listaPronto").appendChild(card);
        }
    });
}



/* ============================================
   CRIAR CARD NO KANBAN
============================================ */
function criarCardTarefa(tarefa) {
    const div = document.createElement("div");
    div.className = "card p-3 mb-2 shadow-sm task-card";

    div.innerHTML = `
        <h4 class="task-title">${tarefa.titulo}</h4>

        <p class="task-desc">${tarefa.descricao || "Sem descrição"}</p>

        <p class="task-info"><strong>Entrega:</strong> ${tarefa.dataEntrega || "—"}</p>
        <p class="task-info"><strong>Resp:</strong> ${tarefa.responsavel}</p>

        <div class="task-buttons">
            <button class="btn-small btn-view" onclick="abrirDetalhes(${tarefa.id})">Ver</button>
            <button class="btn-small btn-edit" onclick="editarTarefa(${tarefa.id})">Editar</button>
            <button class="btn-small btn-delete" onclick="excluirTarefa(${tarefa.id})">Excluir</button>
        </div>
    `;

    return div;
}



/* ============================================
   EXCLUIR TAREFA
============================================ */
function excluirTarefa(id) {
    tarefas = tarefas.filter(t => t.id !== id);
    atualizarKanban();
}



/* ============================================
   EDITAR TAREFA
============================================ */
function editarTarefa(id) {
    const t = tarefas.find(x => x.id === id);
    if (!t) return;

    document.getElementById("tituloTarefa").value = t.titulo;
    document.getElementById("descricaoTarefa").value = t.descricao;
    document.getElementById("dataEntrega").value = t.dataEntrega;
    document.getElementById("prioridade").value = t.prioridade;
    document.getElementById("responsavel").value = t.responsavel;
    document.getElementById("statusTarefa").value = t.status;

    editandoId = id;

    mostrarTela("novaTarefa");
}



/* ============================================
   ABRIR DETALHES EM MODAL
============================================ */
function abrirDetalhes(id) {
    const t = tarefas.find(x => x.id === id);
    if (!t) return;

    document.getElementById("modal-titulo").value = t.titulo;
    document.getElementById("modal-id").value = t.id;
    document.getElementById("modal-prioridade").value = t.prioridade;
    document.getElementById("modal-aberto-por").value = "Usuário Logado";
    document.getElementById("modal-responsavel").value = t.responsavel;
    document.getElementById("modal-status").value = t.status;

    document.getElementById("task-details-modal").style.display = "flex";
}



/* ============================================
   FECHAR MODAL
============================================ */
function hideTaskDetails() {
    document.getElementById("task-details-modal").style.display = "none";
}
