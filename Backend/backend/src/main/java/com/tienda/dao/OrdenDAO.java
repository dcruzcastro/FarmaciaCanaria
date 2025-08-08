package com.tienda.dao;

import com.tienda.model.DetalleOrden;
import com.tienda.model.Orden;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.support.GeneratedKeyHolder;
import org.springframework.jdbc.support.KeyHolder;
import org.springframework.stereotype.Repository;

import java.sql.*;
import java.time.LocalDate;
import java.util.List;

@Repository
public class OrdenDAO {

    private final JdbcTemplate jdbcTemplate;
    private final DetalleOrdenDAO detalleOrdenDAO;

    @Autowired
    public OrdenDAO(JdbcTemplate jdbcTemplate, DetalleOrdenDAO detalleOrdenDAO) {
        this.jdbcTemplate = jdbcTemplate;
        this.detalleOrdenDAO = detalleOrdenDAO;
    }

    public List<Orden> obtenerOrdenes() {
        String sql = "SELECT * FROM dcc_orden";

        return jdbcTemplate.query(sql, (rs, rowNum) -> {
            Orden orden = new Orden();
            orden.setId(rs.getInt("id"));
            orden.setIdCliente(rs.getInt("id_cliente"));
            orden.setFecha(rs.getDate("fecha").toLocalDate());
            orden.setTotal(rs.getDouble("total"));
            List<DetalleOrden> detalles = detalleOrdenDAO.obtenerDetallesPorOrden(orden.getId());
            orden.setDetalles(detalles);

            return orden;
        });
    }

    public Orden obtenerOrdenPorId(int id) {
        String sql = "SELECT * FROM dcc_orden WHERE id = ?";

        return jdbcTemplate.queryForObject(sql, new Object[]{id}, (rs, rowNum) -> {
            Orden orden = new Orden();
            orden.setId(rs.getInt("id"));
            orden.setIdCliente(rs.getInt("id_cliente"));
            orden.setFecha(rs.getDate("fecha").toLocalDate());
            orden.setTotal(rs.getDouble("total"));

            List<DetalleOrden> detalles = detalleOrdenDAO.obtenerDetallesPorOrden(orden.getId());
            orden.setDetalles(detalles);

            return orden;
        });
    }

    public void insertarOrden(Orden orden) {
        String sql = "INSERT INTO dcc_orden (id_cliente, fecha, total) VALUES (?, ?, ?)";
        KeyHolder keyHolder = new GeneratedKeyHolder();

        jdbcTemplate.update(con -> {
            PreparedStatement ps = con.prepareStatement(sql, Statement.RETURN_GENERATED_KEYS);
            ps.setInt(1, orden.getIdCliente());
            ps.setDate(2, Date.valueOf(orden.getFecha()));
            ps.setDouble(3, orden.getTotal());
            return ps;
        }, keyHolder);

        Number key = keyHolder.getKey();
        if (key != null) {
            orden.setId(key.intValue());
        }


        for (DetalleOrden detalle : orden.getDetalles()) {
            detalle.setOrden(orden);
            detalleOrdenDAO.insertarDetalle(detalle);
        }
    }

    public void actualizarOrden(Orden orden) {
        String sql = "UPDATE dcc_orden SET id_cliente = ?, fecha = ?, total = ? WHERE id = ?";

        jdbcTemplate.update(sql,
                orden.getIdCliente(),
                Date.valueOf(orden.getFecha()),
                orden.getTotal(),
                orden.getId());

        detalleOrdenDAO.eliminarDetallesPorOrden(orden.getId());


        for (DetalleOrden detalle : orden.getDetalles()) {
            detalle.setOrden(orden);
            detalleOrdenDAO.insertarDetalle(detalle);
        }
    }

    public void eliminarOrden(int id) {
        detalleOrdenDAO.eliminarDetallesPorOrden(id);

        String sql = "DELETE FROM dcc_orden WHERE id = ?";
        jdbcTemplate.update(sql, id);
    }
}
