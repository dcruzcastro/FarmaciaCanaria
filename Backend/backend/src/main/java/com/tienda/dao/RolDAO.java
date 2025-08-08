package com.tienda.dao;

import com.tienda.model.Rol;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.RowMapper;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public class RolDAO {

    private final JdbcTemplate jdbcTemplate;

    public RolDAO(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    private final RowMapper<Rol> rolRowMapper = (rs, rowNum) -> new Rol(
            rs.getInt("id"),
            rs.getString("nombre"),
            rs.getString("descripcion")
    );

    public List<Rol> obtenerRoles() {
        String sql = "SELECT * FROM dcc_mvc_rol";
        return jdbcTemplate.query(sql, rolRowMapper);
    }

    public Rol obtenerRolPorId(int id) {
        String sql = "SELECT * FROM dcc_mvc_rol WHERE id = ?";
        return jdbcTemplate.queryForObject(sql, rolRowMapper, id);
    }

    public void insertarRol(Rol rol) {
        String sql = "INSERT INTO dcc_mvc_rol (nombre, descripcion) VALUES (?, ?)";
        jdbcTemplate.update(sql,
                rol.getNombre(),
                rol.getDescripcion());
    }

    public void actualizarRol(Rol rol) {
        String sql = "UPDATE dcc_mvc_rol SET nombre = ?, descripcion = ? WHERE id = ?";
        jdbcTemplate.update(sql,
                rol.getNombre(),
                rol.getDescripcion(),
                rol.getId());
    }

    public void eliminarRol(int id) {
        String sql = "DELETE FROM dcc_mvc_rol WHERE id = ?";
        jdbcTemplate.update(sql, id);
    }
}
