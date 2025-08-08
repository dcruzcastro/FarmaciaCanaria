package com.tienda.controller;

import com.tienda.model.Rol;
import com.tienda.service.RolService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("/api/roles")
public class RolController {

    private final RolService rolService;

    @Autowired
    public RolController(RolService rolService) {
        this.rolService = rolService;
    }

    @GetMapping
    public List<Rol> obtenerRoles() {
        return rolService.obtenerRoles();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Rol> obtenerRolPorId(@PathVariable int id) {
        Rol rol = rolService.obtenerRolPorId(id);
        if (rol != null) {
            return ResponseEntity.ok(rol);
        } else {
            return ResponseEntity.notFound().build();
        }
    }

    @PostMapping
    public ResponseEntity<String> insertarRol(@RequestBody Rol rol) {
        rolService.insertarRol(rol);
        return ResponseEntity.ok("Rol creado con éxito");
    }

    @PutMapping("/{id}")
    public ResponseEntity<String> actualizarRol(@PathVariable int id, @RequestBody Rol rol) {
        rol.setId(id);
        rolService.actualizarRol(rol);
        return ResponseEntity.ok("Rol actualizado con éxito");
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> eliminarRol(@PathVariable int id) {
        rolService.eliminarRol(id);
        return ResponseEntity.ok("Rol eliminado con éxito");
    }
}
