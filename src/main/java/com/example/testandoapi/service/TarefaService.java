package com.example.testandoapi.service;

import com.example.testandoapi.model.Tarefa;
import com.example.testandoapi.repository.TarefaRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class TarefaService {

    @Autowired
    private TarefaRepository tarefaRepository;

    public List<Tarefa> listarTodas() {
        return tarefaRepository.findAll();
    }

    public Tarefa criar(Tarefa tarefa) {
        return tarefaRepository.save(tarefa);
    }

    public boolean deletar(Long id) {
        return tarefaRepository.deleteById(id);
    }

    public Optional<Tarefa> buscarPorId(Long id) {
        return tarefaRepository.findById(id);
    }

    public Optional<Tarefa> atualizar(Long id, Tarefa tarefaAtualizada) {
        return tarefaRepository.update(id, tarefaAtualizada);
    }

    public Optional<Tarefa> concluir(Long id, boolean concluida) {
        return tarefaRepository.marcarConcluida(id, concluida);
    }

}
