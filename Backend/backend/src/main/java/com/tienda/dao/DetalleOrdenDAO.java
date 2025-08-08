package com.tienda.dao;

import com.tienda.model.DetalleOrden;
import com.tienda.model.Orden;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.RowMapper;
import org.springframework.stereotype.Repository;

import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.List;

@Repository
public class DetalleOrdenDAO {

    private final JdbcTemplate jdbcTemplate;

    @Autowired
    public DetalleOrdenDAO(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    private final RowMapper<DetalleOrden> detalleRowMapper = (rs, rowNum) -> {
        DetalleOrden detalle = new DetalleOrden();
        detalle.setId(rs.getInt("id"));
        // Crear una instancia Orden con solo el id para relacionar
        Orden orden = new Orden();
        orden.setId(rs.getInt("id_orden"));
        detalle.setOrden(orden);

        detalle.setIdMedicamento(rs.getInt("id_medicamento"));
        detalle.setCantidad(rs.getInt("cantidad"));
        return detalle;
    };

    public List<DetalleOrden> obtenerDetallesPorOrden(int idOrden) {
        String sql = "SELECT * FROM dcc_detalle_orden WHERE id_orden = ?";
        return jdbcTemplate.query(sql, detalleRowMapper, idOrden);
    }

    public void insertarDetalle(DetalleOrden detalle) {
        String sql = "INSERT INTO dcc_detalle_orden (id_orden, id_medicamento, cantidad) VALUES (?, ?, ?)";
        jdbcTemplate.update(sql,
                detalle.getOrden().getId(),
                detalle.getIdMedicamento(),
                detalle.getCantidad()
        );
    }

    public void actualizarDetalle(DetalleOrden detalle) {
        String sql = "UPDATE dcc_detalle_orden SET id_medicamento = ?, cantidad = ? WHERE id = ?";
        jdbcTemplate.update(sql,
                detalle.getIdMedicamento(),
                detalle.getCantidad(),
                detalle.getId()
        );
    }

    public void eliminarDetalle(int id) {
        String sql = "DELETE FROM dcc_detalle_orden WHERE id = ?";
        jdbcTemplate.update(sql, id);
    }

    public void eliminarDetallesPorOrden(int idOrden) {
        String sql = "DELETE FROM dcc_detalle_orden WHERE id_orden = ?";
        jdbcTemplate.update(sql, idOrden);
    }
}
