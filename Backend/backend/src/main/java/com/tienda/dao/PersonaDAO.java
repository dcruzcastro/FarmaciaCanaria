package com.tienda.dao;

import com.tienda.model.Persona;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.RowMapper;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public class PersonaDAO {

    private final JdbcTemplate jdbcTemplate;

    // Inyección automática de JdbcTemplate
    public PersonaDAO(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }


    private final RowMapper<Persona> personaRowMapper = (rs, rowNum) -> new Persona(
            rs.getInt("id"),
            rs.getString("nombre"),
            rs.getString("apellidos"),
            rs.getString("correo"),
            rs.getString("telefono"),
            rs.getString("contrasena") // <- nueva columna
    );

    public List<Persona> obtenerPersonas() {
        String sql = "SELECT * FROM dcc_mvc_persona";
        return jdbcTemplate.query(sql, personaRowMapper);
    }

    public Persona obtenerPersonaPorId(int id) {
        String sql = "SELECT * FROM dcc_mvc_persona WHERE id = ?";
        return jdbcTemplate.queryForObject(sql, personaRowMapper, id);
    }

    public void insertarPersona(Persona persona) {
        String sql = "INSERT INTO dcc_mvc_persona (nombre, apellidos, correo, telefono, contrasena) VALUES (?, ?, ?, ?, ?)";
        jdbcTemplate.update(sql,
                persona.getNombre(),
                persona.getApellidos(),
                persona.getCorreo(),
                persona.getTelefono(),
                persona.getContrasena() // <- agregado
        );
    }

    public void actualizarPersona(Persona persona) {
        String sql = "UPDATE dcc_mvc_persona SET nombre = ?, apellidos = ?, correo = ?, telefono = ?, contrasena = ? WHERE id = ?";
        jdbcTemplate.update(sql,
                persona.getNombre(),
                persona.getApellidos(),
                persona.getCorreo(),
                persona.getTelefono(),
                persona.getContrasena(), // <- agregado
                persona.getId()
        );
    }

    public void eliminarPersona(int id) {
        String sql = "DELETE FROM dcc_mvc_persona WHERE id = ?";
        jdbcTemplate.update(sql, id);
    }
}
