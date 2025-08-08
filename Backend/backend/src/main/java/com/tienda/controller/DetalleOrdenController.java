package com.tienda.controller;

import com.tienda.model.DetalleOrden;
import com.tienda.service.DetalleOrdenService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.*;

@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("/api/detalles")
public class DetalleOrdenController {

    private final DetalleOrdenService detalleOrdenService;

    @Autowired
    public DetalleOrdenController(DetalleOrdenService detalleOrdenService) {
        this.detalleOrdenService = detalleOrdenService;
    }

    @GetMapping("/orden/{idOrden}")
    public List<DetalleOrden> obtenerDetallesPorOrden(@PathVariable int idOrden) {
        return detalleOrdenService.obtenerDetallesPorOrden(idOrden);
    }

    @PostMapping
    public ResponseEntity<Map<String, String>> insertarDetalle(@RequestBody DetalleOrden detalle) {
        detalleOrdenService.insertarDetalle(detalle);
        Map<String, String> respuesta = new HashMap<>();
        respuesta.put("mensaje", "Detalle insertado con éxito");
        return ResponseEntity.ok(respuesta);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Map<String, String>> actualizarDetalle(@PathVariable int id, @RequestBody DetalleOrden detalle) {
        detalle.setId(id);
        detalleOrdenService.actualizarDetalle(detalle);
        Map<String, String> respuesta = new HashMap<>();
        respuesta.put("mensaje", "Detalle actualizado con éxito");
        return ResponseEntity.ok(respuesta);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Map<String, String>> eliminarDetalle(@PathVariable int id) {
        detalleOrdenService.eliminarDetalle(id);
        Map<String, String> respuesta = new HashMap<>();
        respuesta.put("mensaje", "Detalle eliminado con éxito");
        return ResponseEntity.ok(respuesta);
    }

    @DeleteMapping("/orden/{idOrden}")
    public ResponseEntity<Map<String, String>> eliminarDetallesPorOrden(@PathVariable int idOrden) {
        detalleOrdenService.eliminarDetallesPorOrden(idOrden);
        Map<String, String> respuesta = new HashMap<>();
        respuesta.put("mensaje", "Detalles de la orden eliminados con éxito");
        return ResponseEntity.ok(respuesta);
    }
}
