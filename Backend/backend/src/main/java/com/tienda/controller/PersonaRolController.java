package com.tienda.controller;

import com.tienda.model.PersonaRol;
import com.tienda.service.PersonaRolService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("/api/personas-roles")
public class PersonaRolController {

    private final PersonaRolService personaRolService;

    @Autowired
    public PersonaRolController(PersonaRolService personaRolService) {
        this.personaRolService = personaRolService;
    }

    @GetMapping
    public List<PersonaRol> obtenerAsociaciones() {
        return personaRolService.obtenerAsociaciones();
    }

    @PostMapping
    public ResponseEntity<String> insertarAsociacion(@RequestBody PersonaRol personaRol) {
        System.out.println("Recibido personaRol: personaId=" +
                (personaRol.getPersona() != null ? personaRol.getPersona().getId() : "null") +
                ", rolId=" +
                (personaRol.getRol() != null ? personaRol.getRol().getId() : "null"));
        personaRolService.insertarAsociacion(personaRol);
        return ResponseEntity.ok("Asociación creada con éxito");
    }

    @PutMapping("/{id}")
    public ResponseEntity<String> actualizarAsociacion(@PathVariable int id, @RequestBody PersonaRol personaRol) {
        System.out.println("Actualizar asociación id: " + id);
        System.out.println("Datos recibidos personaId: " + personaRol.getPersona().getId() + ", rolId: " + personaRol.getRol().getId());
        try {
            personaRolService.actualizarAsociacion(id, personaRol);
            return ResponseEntity.ok("Asociación actualizada con éxito");
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }


    @DeleteMapping("/{id}")
    public ResponseEntity<String> eliminarAsociacion(@PathVariable int id) {
        personaRolService.eliminarAsociacion(id);
        return ResponseEntity.ok("Asociación eliminada con éxito");
    }
}
