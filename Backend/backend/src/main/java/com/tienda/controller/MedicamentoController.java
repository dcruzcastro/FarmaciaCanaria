package com.tienda.controller;

import com.tienda.model.Medicamento;
import com.tienda.service.MedicamentoService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("/api/medicamentos")
public class MedicamentoController {

    private final MedicamentoService medicamentoService;

    @Autowired
    public MedicamentoController(MedicamentoService medicamentoService) {
        this.medicamentoService = medicamentoService;
    }

    @GetMapping
    public List<Medicamento> obtenerMedicamentos() {
        return medicamentoService.obtenerMedicamentos();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Medicamento> obtenerMedicamentoPorId(@PathVariable int id) {
        Medicamento medicamento = medicamentoService.obtenerMedicamentoPorId(id);
        if (medicamento != null) {
            return ResponseEntity.ok(medicamento);
        } else {
            return ResponseEntity.notFound().build();
        }
    }

    @PostMapping
    public ResponseEntity<Map<String, String>> insertarMedicamento(@RequestBody Medicamento medicamento) {
        medicamentoService.insertarMedicamento(medicamento);
        Map<String, String> respuesta = new HashMap<>();
        respuesta.put("mensaje", "Medicamento creado con éxito");
        return ResponseEntity.ok(respuesta);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Map<String, String>> actualizarMedicamento(@PathVariable int id, @RequestBody Medicamento medicamento) {
        medicamento.setId(id);
        medicamentoService.actualizarMedicamento(medicamento);
        Map<String, String> respuesta = new HashMap<>();
        respuesta.put("mensaje", "Medicamento actualizado con éxito");
        return ResponseEntity.ok(respuesta);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Map<String, String>> eliminarMedicamento(@PathVariable int id) {
        medicamentoService.eliminarMedicamento(id);
        Map<String, String> respuesta = new HashMap<>();
        respuesta.put("mensaje", "Medicamento eliminado con éxito");
        return ResponseEntity.ok(respuesta);
    }
}
