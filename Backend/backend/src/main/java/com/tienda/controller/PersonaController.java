package com.tienda.controller;

import com.tienda.model.Persona;
import com.tienda.service.PersonaService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("/api/personas")
public class PersonaController {

    private final PersonaService personaService;

    @Autowired
    public PersonaController(PersonaService personaService) {
        this.personaService = personaService;
    }

    @GetMapping
    public List<Persona> obtenerPersonas() {
        return personaService.obtenerPersonas();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Persona> obtenerPersonaPorId(@PathVariable int id) {
        Persona persona = personaService.obtenerPersonaPorId(id);
        if (persona != null) {
            return ResponseEntity.ok(persona);
        } else {
            return ResponseEntity.notFound().build();
        }
    }

    @PostMapping
    public ResponseEntity<Map<String, String>> insertarPersona(@RequestBody Persona persona) {
        personaService.insertarPersona(persona);
        Map<String, String> respuesta = new HashMap<>();
        respuesta.put("mensaje", "Persona creada con éxito");
        return ResponseEntity.ok(respuesta);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Map<String, String>> actualizarPersona(@PathVariable int id, @RequestBody Persona persona) {
        persona.setId(id);
        personaService.actualizarPersona(persona);
        Map<String, String> respuesta = new HashMap<>();
        respuesta.put("mensaje", "Persona actualizada con éxito");
        return ResponseEntity.ok(respuesta);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Map<String, String>> eliminarPersona(@PathVariable int id) {
        personaService.eliminarPersona(id);
        Map<String, String> respuesta = new HashMap<>();
        respuesta.put("mensaje", "Persona eliminada con éxito");
        return ResponseEntity.ok(respuesta);
    }
}
