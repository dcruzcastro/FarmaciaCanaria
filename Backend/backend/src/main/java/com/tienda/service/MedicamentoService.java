package com.tienda.service;

import com.tienda.dao.MedicamentoDAO;
import com.tienda.model.Medicamento;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class MedicamentoService {

    private final MedicamentoDAO medicamentoDAO;

    public MedicamentoService(MedicamentoDAO medicamentoDAO) {
        this.medicamentoDAO = medicamentoDAO;
    }

    public List<Medicamento> obtenerMedicamentos() {
        return medicamentoDAO.obtenerMedicamentos();
    }

    public Medicamento obtenerMedicamentoPorId(int id) {
        return medicamentoDAO.obtenerPorId(id);
    }

    public void insertarMedicamento(Medicamento m) {
        medicamentoDAO.insertarMedicamento(m);
    }

    public void actualizarMedicamento(Medicamento m) {
        medicamentoDAO.actualizarMedicamento(m);
    }

    public void eliminarMedicamento(int id) {
        medicamentoDAO.eliminarMedicamento(id);
    }
}
