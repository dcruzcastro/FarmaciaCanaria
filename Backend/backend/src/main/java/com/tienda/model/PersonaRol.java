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
@Table(name = "dcc_mvc_persona_rol")
public class PersonaRol {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @Column(name = "idPersona", insertable = false, updatable = false)
    private Integer idPersona;

    @Column(name = "idRol", insertable = false, updatable = false)
    private Integer idRol;

    @ManyToOne
    @JoinColumn(name = "idPersona", referencedColumnName = "id", nullable = false)
    private Persona persona;

    @ManyToOne
    @JoinColumn(name = "idRol", referencedColumnName = "id", nullable = false)
    private Rol rol;

    public PersonaRol() {}

    public PersonaRol(Integer id, Persona persona, Rol rol) {
        this.id = id;
        this.persona = persona;
        this.rol = rol;
    }

    public PersonaRol(Persona persona, Rol rol) {
        this(null, persona, rol);
    }

    // Getters y setters

    public Integer getId() {
        return id;
    }

    public void setId(Integer id) {
        this.id = id;
    }

    public Integer getIdPersona() {
        return idPersona;
    }

    public Integer getIdRol() {
        return idRol;
    }

    public Persona getPersona() {
        return persona;
    }

    public void setPersona(Persona persona) {
        this.persona = persona;
    }

    public Rol getRol() {
        return rol;
    }

    public void setRol(Rol rol) {
        this.rol = rol;
    }

    @Override
    public String toString() {
        return "PersonaRol{" +
                "id=" + id +
                ", persona=" + (persona != null ? persona.getId() : null) +
                ", rol=" + (rol != null ? rol.getId() : null) +
                '}';
    }
}
