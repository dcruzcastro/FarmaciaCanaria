package com.tienda.controller;

import com.tienda.model.Orden;
import com.tienda.service.OrdenService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("/api/ordenes")
public class OrdenController {

    private final OrdenService ordenService;

    @Autowired
    public OrdenController(OrdenService ordenService) {
        this.ordenService = ordenService;
    }

    @GetMapping
    public List<Orden> obtenerOrdenes() {
        return ordenService.obtenerOrdenes();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Orden> obtenerOrdenPorId(@PathVariable int id) {
        Orden orden = ordenService.obtenerOrdenPorId(id);
        if (orden != null) {
            return ResponseEntity.ok(orden);
        } else {
            return ResponseEntity.notFound().build();
        }
    }

    @PostMapping
    public ResponseEntity<Map<String, String>> insertarOrden(@RequestBody Orden orden) {
        ordenService.insertarOrden(orden);
        Map<String, String> respuesta = new HashMap<>();
        respuesta.put("mensaje", "Orden creada con éxito");
        return ResponseEntity.ok(respuesta);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Map<String, String>> actualizarOrden(@PathVariable int id, @RequestBody Orden orden) {
        orden.setId(id);
        ordenService.actualizarOrden(orden);
        Map<String, String> respuesta = new HashMap<>();
        respuesta.put("mensaje", "Orden actualizada con éxito");
        return ResponseEntity.ok(respuesta);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Map<String, String>> eliminarOrden(@PathVariable int id) {
        ordenService.eliminarOrden(id);
        Map<String, String> respuesta = new HashMap<>();
        respuesta.put("mensaje", "Orden eliminada con éxito");
        return ResponseEntity.ok(respuesta);
    }
}
