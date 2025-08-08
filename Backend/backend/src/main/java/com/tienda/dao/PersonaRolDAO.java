package com.tienda.dao;

import com.tienda.model.PersonaRol;
import com.tienda.model.Persona;
import com.tienda.model.Rol;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.RowMapper;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public class PersonaRolDAO {

    private final JdbcTemplate jdbcTemplate;

    public PersonaRolDAO(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    private final RowMapper<PersonaRol> personaRolRowMapper = (rs, rowNum) -> {
        Persona persona = new Persona(
                rs.getInt("idPersona"),
                rs.getString("nombrePersona"),
                rs.getString("apellidos"),
                rs.getString("correo"),
                rs.getString("telefono"),
                rs.getString("contrasena")
        );
        Rol rol = new Rol(
                rs.getInt("idRol"),
                rs.getString("nombreRol"),
                rs.getString("descripcion")
        );
        PersonaRol pr = new PersonaRol();
        pr.setId(rs.getInt("id"));
        pr.setPersona(persona);
        pr.setRol(rol);
        return pr;
    };

    public List<PersonaRol> obtenerAsociaciones() {
        String sql = "SELECT pr.id, " +
                "p.id AS idPersona, p.nombre AS nombrePersona, p.apellidos, p.correo, p.telefono, p.contrasena, " +
                "r.id AS idRol, r.nombre AS nombreRol, r.descripcion " +
                "FROM dcc_mvc_persona_rol pr " +
                "JOIN dcc_mvc_persona p ON pr.idPersona = p.id " +
                "JOIN dcc_mvc_rol r ON pr.idRol = r.id";

        return jdbcTemplate.query(sql, personaRolRowMapper);
    }

    public PersonaRol obtenerAsociacionPorId(int id) {
        String sql = "SELECT pr.id, " +
                "p.id AS idPersona, p.nombre AS nombrePersona, p.apellidos, p.correo, p.telefono, pcontrasena, " +
                "r.id AS idRol, r.nombre AS nombreRol, r.descripcion " +
                "FROM dcc_mvc_persona_rol pr " +
                "JOIN dcc_mvc_persona p ON pr.idPersona = p.id " +
                "JOIN dcc_mvc_rol r ON pr.idRol = r.id " +
                "WHERE pr.id = ?";

        return jdbcTemplate.queryForObject(sql, personaRolRowMapper, id);
    }

    public boolean existeAsociacionPorPersona(int idPersona) {
        String sql = "SELECT COUNT(*) FROM dcc_mvc_persona_rol WHERE idPersona = ?";
        Integer count = jdbcTemplate.queryForObject(sql, Integer.class, idPersona);
        return count != null && count > 0;
    }

    public void insertarAsociacion(PersonaRol personaRol) {
        // Validar que no exista otra asociación para la misma persona
        if (existeAsociacionPorPersona(personaRol.getPersona().getId())) {
            throw new RuntimeException("La persona ya tiene un rol asignado");
        }

        String sql = "INSERT INTO dcc_mvc_persona_rol (idPersona, idRol) VALUES (?, ?)";
        jdbcTemplate.update(sql,
                personaRol.getPersona().getId(),
                personaRol.getRol().getId());
    }

    public void eliminarAsociacion(int id) {
        String sql = "DELETE FROM dcc_mvc_persona_rol WHERE id = ?";
        jdbcTemplate.update(sql, id);
    }

    public void actualizarAsociacion(int id, PersonaRol personaRol) {
        String sql = "UPDATE dcc_mvc_persona_rol SET idPersona = ?, idRol = ? WHERE id = ?";
        int filas = jdbcTemplate.update(sql,
                personaRol.getPersona().getId(),
                personaRol.getRol().getId(),
                id);
        System.out.println("Filas actualizadas: " + filas);
        if (filas == 0) {
            throw new RuntimeException("No se encontró la asociación para actualizar");
        }
    }
}
