package com.tienda.service;

import com.tienda.dao.DetalleOrdenDAO;
import com.tienda.model.DetalleOrden;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class DetalleOrdenService {

    private final DetalleOrdenDAO detalleOrdenDAO;

    public DetalleOrdenService(DetalleOrdenDAO detalleOrdenDAO) {
        this.detalleOrdenDAO = detalleOrdenDAO;
    }

    public List<DetalleOrden> obtenerDetallesPorOrden(int idOrden) {
        return detalleOrdenDAO.obtenerDetallesPorOrden(idOrden);
    }

    public void insertarDetalle(DetalleOrden detalle) {
        detalleOrdenDAO.insertarDetalle(detalle);
    }

    public void actualizarDetalle(DetalleOrden detalle) {
        detalleOrdenDAO.actualizarDetalle(detalle);
    }

    public void eliminarDetalle(int id) {
        detalleOrdenDAO.eliminarDetalle(id);
    }

    public void eliminarDetallesPorOrden(int idOrden) {
        detalleOrdenDAO.eliminarDetallesPorOrden(idOrden);
    }
}
