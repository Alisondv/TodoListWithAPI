package com.example.testandoapi.repository;

import com.example.testandoapi.model.Tarefa;
import org.springframework.stereotype.Repository;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import java.util.concurrent.atomic.AtomicLong;

@Repository
public class TarefaRepository {

    private final List<Tarefa> tarefas = new ArrayList<>();

    private final AtomicLong idGenerator = new AtomicLong(1);

    public List<Tarefa> findAll() {
        return new ArrayList<>(tarefas);
    }

    public Tarefa save(Tarefa tarefa) {
        tarefa.setId(idGenerator.getAndIncrement());
        tarefas.add(tarefa);
        return tarefa;
    }

    public boolean deleteById(Long id) {
        return tarefas.removeIf(tarefa -> tarefa.getId().equals(id));
    }

    public Optional<Tarefa> findById(Long id) {
        return tarefas.stream()
                .filter(tarefa -> tarefa.getId().equals(id))
                .findFirst();
    }

    public Optional<Tarefa> update(Long id, Tarefa tarefaAtualizada) {
        Optional<Tarefa> tarefaExistente = findById(id);

        if (tarefaExistente.isPresent()) {
            Tarefa tarefa = tarefaExistente.get();
            tarefa.setTitulo(tarefaAtualizada.getTitulo());
            tarefa.setDescricao(tarefaAtualizada.getDescricao());
            tarefa.setConcluida(tarefaAtualizada.isConcluida());
            return Optional.of(tarefa);
        }

        return Optional.empty();
    }

    public Optional<Tarefa> marcarConcluida(Long id, boolean concluida) {
        Optional<Tarefa> tarefaOpt = this.findById(id);

        if (tarefaOpt.isPresent()) {
            Tarefa tarefa = tarefaOpt.get();
            tarefa.setConcluida(concluida);
            return Optional.of(tarefa);
        }

        return Optional.empty();
    }
}
