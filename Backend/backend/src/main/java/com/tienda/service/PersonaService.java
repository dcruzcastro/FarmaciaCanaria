package com.tienda.service;

import com.tienda.dao.PersonaDAO;
import com.tienda.model.Persona;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class PersonaService {

    private final PersonaDAO personaDAO;

    @Autowired
    public PersonaService(PersonaDAO personaDAO) {
        this.personaDAO = personaDAO;
    }

    public List<Persona> obtenerPersonas() {
        return personaDAO.obtenerPersonas();
    }

    public Persona obtenerPersonaPorId(int id) {
        return personaDAO.obtenerPersonaPorId(id);
    }

    public void insertarPersona(Persona persona) {
        personaDAO.insertarPersona(persona);
    }

    public void actualizarPersona(Persona persona) {
        personaDAO.actualizarPersona(persona);
    }

    public void eliminarPersona(int id) {
        personaDAO.eliminarPersona(id);
    }
}
