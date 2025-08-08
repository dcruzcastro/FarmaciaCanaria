package com.tienda.service;

import com.tienda.dao.PersonaRolDAO;
import com.tienda.model.PersonaRol;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class PersonaRolService {

    private final PersonaRolDAO personaRolDAO;

    @Autowired
    public PersonaRolService(PersonaRolDAO personaRolDAO) {
        this.personaRolDAO = personaRolDAO;
    }

    public List<PersonaRol> obtenerAsociaciones() {
        return personaRolDAO.obtenerAsociaciones();
    }
    public PersonaRol obtenerAsociacionPorId(int id) {
        return personaRolDAO.obtenerAsociacionPorId(id);
    }

    public void insertarAsociacion(PersonaRol personaRol) {
        personaRolDAO.insertarAsociacion(personaRol);
    }

    public void eliminarAsociacion(int id) {
        personaRolDAO.eliminarAsociacion(id);
    }

    public void actualizarAsociacion(int id, PersonaRol personaRol) {

        PersonaRol existente = obtenerAsociacionPorId(id);
        if (existente == null) {
            throw new RuntimeException("Asociación no encontrada");
        }

        if (!existente.getPersona().getId().equals(personaRol.getPersona().getId())
                && personaRolDAO.existeAsociacionPorPersona(personaRol.getPersona().getId())) {
            throw new RuntimeException("La persona ya tiene un rol asignado");
        }
        personaRolDAO.actualizarAsociacion(id, personaRol);
    }
}
