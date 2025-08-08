package com.tienda.model;

import jakarta.persistence.Entity;
import jakarta.persistence.Table;
import jakarta.persistence.Id;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Column;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.JoinColumn;

@Entity
@Table(name = "dcc_detalle_orden")
public class DetalleOrden {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    // Relación ManyToOne con Orden
    @ManyToOne
    @JoinColumn(name = "id_orden", nullable = false)
    private Orden orden;

    @Column(name = "id_medicamento", nullable = false)
    private Integer idMedicamento;

    @Column(nullable = false)
    private Integer cantidad;

    public DetalleOrden() {
    }

    public DetalleOrden(Integer id, Orden orden, Integer idMedicamento, Integer cantidad) {
        this.id = id;
        this.orden = orden;
        this.idMedicamento = idMedicamento;
        this.cantidad = cantidad;
    }

    public DetalleOrden(Orden orden, Integer idMedicamento, Integer cantidad) {
        this(null, orden, idMedicamento, cantidad);
    }

    // Getters y setters

    public Integer getId() {
        return id;
    }

    public void setId(Integer id) {
        this.id = id;
    }

    public Orden getOrden() {
        return orden;
    }

    public void setOrden(Orden orden) {
        this.orden = orden;
    }

    public Integer getIdMedicamento() {
        return idMedicamento;
    }

    public void setIdMedicamento(Integer idMedicamento) {
        this.idMedicamento = idMedicamento;
    }

    public Integer getCantidad() {
        return cantidad;
    }

    public void setCantidad(Integer cantidad) {
        this.cantidad = cantidad;
    }

    @Override
    public String toString() {
        return "DetalleOrden{" +
                "id=" + id +
                ", orden=" + (orden != null ? orden.getId() : null) +
                ", idMedicamento=" + idMedicamento +
                ", cantidad=" + cantidad +
                '}';
    }
}
