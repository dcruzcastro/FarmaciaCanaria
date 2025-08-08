package com.tienda.service;

import com.tienda.dao.DetalleOrdenDAO;
import com.tienda.dao.MedicamentoDAO;
import com.tienda.dao.OrdenDAO;
import com.tienda.model.DetalleOrden;
import com.tienda.model.Medicamento;
import com.tienda.model.Orden;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class OrdenService {

    private final OrdenDAO ordenDAO;
    private final DetalleOrdenDAO detalleOrdenDAO;
    private final MedicamentoDAO medicamentoDAO;

    @Autowired
    public OrdenService(OrdenDAO ordenDAO, DetalleOrdenDAO detalleOrdenDAO, MedicamentoDAO medicamentoDAO) {
        this.ordenDAO = ordenDAO;
        this.detalleOrdenDAO = detalleOrdenDAO;
        this.medicamentoDAO = medicamentoDAO;
    }

    public List<Orden> obtenerOrdenes() {
        return ordenDAO.obtenerOrdenes();
    }

    public Orden obtenerOrdenPorId(int id) {
        return ordenDAO.obtenerOrdenPorId(id);
    }

    public void insertarOrden(Orden orden) {
        double total = calcularTotal(orden.getDetalles());
        orden.setTotal(total);
        ordenDAO.insertarOrden(orden);

    }

    public void actualizarOrden(Orden orden) {
        double total = calcularTotal(orden.getDetalles());
        orden.setTotal(total);
        ordenDAO.actualizarOrden(orden);
    }

    public void eliminarOrden(int id) {
        ordenDAO.eliminarOrden(id);
    }

    private double calcularTotal(List<DetalleOrden> detalles) {
        return detalles.stream()
                .mapToDouble(detalle -> {
                    Medicamento medicamento = medicamentoDAO.obtenerPorId(detalle.getIdMedicamento());
                    return medicamento != null ? medicamento.getPrecio() * detalle.getCantidad() : 0.0;
                })
                .sum();
    }
}
