package com.tienda.dao;

import com.tienda.model.Medicamento;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.RowMapper;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public class MedicamentoDAO {

    private final JdbcTemplate jdbcTemplate;

    public MedicamentoDAO(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    private final RowMapper<Medicamento> medicamentoRowMapper = (rs, rowNum) -> new Medicamento(
            rs.getInt("id"),
            rs.getString("nombre"),
            rs.getString("dosis"),
            rs.getInt("cantidad"),
            rs.getString("descripcion"),
            rs.getDouble("precio"),
            rs.getString("url")
    );

    public List<Medicamento> obtenerMedicamentos() {
        String sql = "SELECT * FROM dcc_medicamentos";
        return jdbcTemplate.query(sql, medicamentoRowMapper);
    }

    public Medicamento obtenerPorId(int id) {
        String sql = "SELECT * FROM dcc_medicamentos WHERE id = ?";
        return jdbcTemplate.queryForObject(sql, medicamentoRowMapper, id);
    }

    public void insertarMedicamento(Medicamento m) {
        String sql = "INSERT INTO dcc_medicamentos (nombre, dosis, cantidad, descripcion, precio, url) VALUES (?, ?, ?, ?, ?, ?)";
        jdbcTemplate.update(sql,
                m.getNombre(),
                m.getDosis(),
                m.getCantidad(),
                m.getDescripcion(),
                m.getPrecio(),
                m.getUrl()
        );
    }

    public void actualizarMedicamento(Medicamento m) {
        String sql = "UPDATE dcc_medicamentos SET nombre = ?, dosis = ?, cantidad = ?, descripcion = ?, precio = ?, url = ? WHERE id = ?";
        jdbcTemplate.update(sql,
                m.getNombre(),
                m.getDosis(),
                m.getCantidad(),
                m.getDescripcion(),
                m.getPrecio(),
                m.getUrl(),
                m.getId()
        );
    }

    public void eliminarMedicamento(int id) {
        String sql = "DELETE FROM dcc_medicamentos WHERE id = ?";
        jdbcTemplate.update(sql, id);
    }
}
