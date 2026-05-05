const API_URL = 'http://localhost:8080/tarefas';

let modalTarefa;

document.addEventListener('DOMContentLoaded', function () {
    modalTarefa = new bootstrap.Modal(document.getElementById('modalTarefa'));
    carregarTarefas();
});

async function carregarTarefas() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error('Erro ao carregar tarefas');
        }

        const tarefas = await response.json();
        renderizarTarefas(tarefas);

    } catch (error) {
        console.error('Erro:', error);
        mostrarErro('Não foi possível carregar as tarefas. A API está rodando?');
    }
}

async function salvarTarefa() {
    const id = document.getElementById('tarefaId').value;
    const titulo = document.getElementById('titulo').value.trim();
    const descricao = document.getElementById('descricao').value.trim();
    const concluida = document.getElementById('concluida').checked;

    if (!titulo) {
        alert('Por favor, preencha o título da tarefa');
        return;
    }

    const tarefa = {
        titulo: titulo,
        descricao: descricao,
        concluida: concluida
    };

    try {
        let response;

        if (id) {
            response = await fetch(`${API_URL}/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(tarefa)
            });
        } else {
            response = await fetch(API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(tarefa)
            });
        }

        if (!response.ok) {
            throw new Error('Erro ao salvar tarefa');
        }

        modalTarefa.hide();
        carregarTarefas();

    } catch (error) {
        console.error('Erro:', error);
        alert('Não foi possível salvar a tarefa');
    }
}

async function concluirTarefa(id, concluida) {
    const endpoint = concluida ? 'reabrir' : 'concluir';

    try {
        const response = await fetch(`${API_URL}/${id}/${endpoint}`, {
            method: 'PATCH'
        });

        if (!response.ok) {
            throw new Error('Erro ao atualizar tarefa');
        }

        carregarTarefas();

    } catch (error) {
        console.error('Erro:', error);
        alert('Não foi possível atualizar a tarefa');
    }
}

async function deletarTarefa(id) {
    if (!confirm('Tem certeza que deseja excluir esta tarefa?')) {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE'
        });

        if (!response.ok) {
            throw new Error('Erro ao deletar tarefa');
        }

        carregarTarefas();

    } catch (error) {
        console.error('Erro:', error);
        alert('Não foi possível deletar a tarefa');
    }
}

function abrirModalNovaTarefa() {
    document.getElementById('tarefaId').value = '';
    document.getElementById('titulo').value = '';
    document.getElementById('descricao').value = '';
    document.getElementById('concluida').checked = false;
    document.getElementById('modalTarefaLabel').innerHTML =
        '<i class="bi bi-plus-circle"></i> Nova Tarefa';
}

async function abrirModalEditar(id) {
    try {
        const response = await fetch(`${API_URL}/${id}`);

        if (!response.ok) {
            throw new Error('Tarefa não encontrada');
        }

        const tarefa = await response.json();

        document.getElementById('tarefaId').value = tarefa.id;
        document.getElementById('titulo').value = tarefa.titulo;
        document.getElementById('descricao').value = tarefa.descricao || '';
        document.getElementById('concluida').checked = tarefa.concluida;
        document.getElementById('modalTarefaLabel').innerHTML =
            '<i class="bi bi-pencil"></i> Editar Tarefa';

        modalTarefa.show();

    } catch (error) {
        console.error('Erro:', error);
        alert('Não foi possível carregar a tarefa');
    }
}

function renderizarTarefas(tarefas) {
    const listaTarefas = document.getElementById('listaTarefas');

    if (tarefas.length === 0) {
        listaTarefas.innerHTML = `
            <div class="text-center text-muted py-4">
                <i class="bi bi-inbox" style="font-size: 3rem;"></i>
                <p class="mt-3">Nenhuma tarefa cadastrada. Clique em "Nova Tarefa" para começar!</p>
            </div>
        `;
        return;
    }

    listaTarefas.innerHTML = tarefas.map(tarefa => criarCardTarefa(tarefa)).join('');
}

function criarCardTarefa(tarefa) {
    const classeConcluida = tarefa.concluida ? 'task-completed' : '';
    const icone = tarefa.concluida
        ? 'bi-check-circle-fill text-success'
        : 'bi-circle text-secondary';
    const descricaoHtml = tarefa.descricao
        ? `<p class="card-text text-muted ${classeConcluida}">${tarefa.descricao}</p>`
        : '';

    const btnConcluir = tarefa.concluida
        ? `<button class="btn btn-outline-secondary btn-sm"
                   onclick="concluirTarefa(${tarefa.id}, true)"
                   title="Reabrir">
               <i class="bi bi-arrow-counterclockwise"></i>
           </button>`
        : `<button class="btn btn-outline-success btn-sm"
                   onclick="concluirTarefa(${tarefa.id}, false)"
                   title="Concluir">
               <i class="bi bi-check-lg"></i>
           </button>`;

    return `
        <div class="card task-item mb-3">
            <div class="card-body">
                <div class="d-flex justify-content-between align-items-start">
                    <div class="flex-grow-1">
                        <h5 class="card-title ${classeConcluida}">
                            <i class="bi ${icone} me-2"></i>
                            ${tarefa.titulo}
                        </h5>
                        ${descricaoHtml}
                        <small class="text-muted">
                            <i class="bi bi-clock"></i> ${formatarData(tarefa.dataCriacao)}
                        </small>
                    </div>
                    <div class="btn-group" role="group">
                        ${btnConcluir}
                        <button class="btn btn-outline-primary btn-sm"
                                onclick="abrirModalEditar(${tarefa.id})"
                                title="Editar">
                            <i class="bi bi-pencil"></i>
                        </button>
                        <button class="btn btn-outline-danger btn-sm"
                                onclick="deletarTarefa(${tarefa.id})"
                                title="Excluir">
                            <i class="bi bi-trash"></i>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function formatarData(dataString) {
    return new Date(dataString).toLocaleString('pt-BR');
}

function mostrarErro(mensagem) {
    document.getElementById('listaTarefas').innerHTML = `
        <div class="alert alert-danger" role="alert">
            <i class="bi bi-exclamation-triangle-fill me-2"></i>
            ${mensagem}
        </div>
    `;
}
