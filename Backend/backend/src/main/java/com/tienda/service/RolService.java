package com.tienda.service;

import com.tienda.dao.RolDAO;
import com.tienda.model.Rol;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class RolService {

    private final RolDAO rolDAO;

    @Autowired
    public RolService(RolDAO rolDAO) {
        this.rolDAO = rolDAO;
    }

    public List<Rol> obtenerRoles() {
        return rolDAO.obtenerRoles();
    }

    public Rol obtenerRolPorId(int id) {
        return rolDAO.obtenerRolPorId(id);
    }

    public void insertarRol(Rol rol) {
        rolDAO.insertarRol(rol);
    }

    public void actualizarRol(Rol rol) {
        rolDAO.actualizarRol(rol);
    }

    public void eliminarRol(int id) {
        rolDAO.eliminarRol(id);
    }
}
