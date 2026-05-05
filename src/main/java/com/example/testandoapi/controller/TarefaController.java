package com.example.testandoapi.controller;

import com.example.testandoapi.model.Tarefa;
import com.example.testandoapi.service.TarefaService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/tarefas")
public class TarefaController {

    @Autowired
    private TarefaService service;

    @GetMapping
    public ResponseEntity<List<Tarefa>> listarTodas() {
        List<Tarefa> tarefas = service.listarTodas();
        return ResponseEntity.ok(tarefas);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Tarefa> buscarPorId(@PathVariable Long id) {
        Optional<Tarefa> tarefa = service.buscarPorId(id);

        return tarefa
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<Tarefa> criar(@RequestBody Tarefa tarefa) {
        Tarefa novaTarefa = service.criar(tarefa);
        return ResponseEntity.status(HttpStatus.CREATED).body(novaTarefa);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Tarefa> deletar(@PathVariable Long id) {
        boolean deletado = service.deletar(id);

        if (deletado) {
            return ResponseEntity.noContent().build(); // 204
        } else {
            return ResponseEntity.notFound().build(); // 404
        }

    }

    @PutMapping("/{id}")
    public ResponseEntity<Tarefa> atualizar(
            @PathVariable Long id,
            @RequestBody Tarefa tarefaAtualizada) {

        Optional<Tarefa> tarefa = service.atualizar(id, tarefaAtualizada);
        return tarefa
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PatchMapping("/{id}/concluir")
    public ResponseEntity<Tarefa> marcarConcluida(@PathVariable Long id) {
        Optional<Tarefa> tarefa = service.concluir(id, true);
        return tarefa
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PatchMapping("/{id}/reabrir")
    public ResponseEntity<Tarefa> reabrirTarefa(@PathVariable Long id) {
        Optional<Tarefa> tarefa = service.concluir(id, false);
        return tarefa
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

}
