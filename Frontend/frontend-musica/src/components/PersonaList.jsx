import React, { useEffect, useState } from 'react';
import Button from 'react-bootstrap/Button';
import PersonaForm from './PersonaForm';
import personaService from '../services/personaService';
import rolService from '../services/rolService';

const ConfirmDialog = ({ visible, message, onConfirm, onCancel }) => {
  if (!visible) return null;

  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
      backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex',
      justifyContent: 'center', alignItems: 'center', zIndex: 10000
    }}>
      <div style={{
        backgroundColor: 'white', padding: '20px', borderRadius: '8px',
        maxWidth: '400px', width: '100%', textAlign: 'center',
        boxShadow: '0 2px 10px rgba(0,0,0,0.3)'
      }}>
        <p>{message}</p>
        <Button variant="secondary" onClick={onConfirm} style={{ marginRight: '10px', backgroundColor: '#7E57C2', borderColor: '#7E57C2' }}>
          Sí
        </Button>
        <Button variant="light" onClick={onCancel} style={{ borderColor: '#aaa' }}>
          No
        </Button>
      </div>
    </div>
  );
};

const PersonaList = () => {
  const [personas, setPersonas] = useState([]);
  const [roles, setRoles] = useState([]);
  const [editingPersona, setEditingPersona] = useState(null);
  const [mensaje, setMensaje] = useState('');
  const [showConfirm, setShowConfirm] = useState(false);
  const [personaToDelete, setPersonaToDelete] = useState(null);

  useEffect(() => {
    cargarDatos();
  }, []);

  const cargarDatos = async () => {
    try {
      const personasData = await personaService.getAll();
      setPersonas(personasData);
    } catch (error) {
      console.error('Error al cargar personas:', error);
    }

    try {
      const rolesData = await rolService.getAll();
      setRoles(rolesData);
    } catch (error) {
      console.error('Error al cargar roles:', error);
    }
  };

  const mostrarMensaje = (texto) => {
    setMensaje(texto);
    setTimeout(() => setMensaje(''), 3000);
  };

  const confirmarEliminar = (persona) => {
    setPersonaToDelete(persona);
    setShowConfirm(true);
  };

  const handleDelete = () => {
    if (personaToDelete) {
      personaService.deletePersona(personaToDelete.id)
        .then(() => {
          cargarDatos();
          mostrarMensaje('✅ Persona eliminada con éxito');
          setShowConfirm(false);
          setPersonaToDelete(null);
        })
        .catch(err => {
          console.error(err);
          setShowConfirm(false);
          setPersonaToDelete(null);
        });
    }
  };

  const handleCancelDelete = () => {
    setShowConfirm(false);
    setPersonaToDelete(null);
  };

  const handleEdit = (persona) => {
    setEditingPersona(persona);
  };

  const handleFormSubmit = (persona) => {
    if (persona.id) {
      personaService.updatePersona(persona.id, persona)
        .then(() => {
          cargarDatos();
          setEditingPersona(null);
          mostrarMensaje('✏️ Persona actualizada con éxito');
        });
    } else {
      personaService.createPersona(persona)
        .then(() => {
          cargarDatos();
          mostrarMensaje('🎉 Persona creada con éxito');
        });
    }
  };

  const obtenerNombreRol = (idRol) => {
    const rol = roles.find(r => r.id === idRol);
    return rol?.nombre || 'Sin rol';
  };

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      padding: '20px',
      maxWidth: '900px',
      margin: '0 auto'
    }}>
      <img
        src="https://t3.ftcdn.net/jpg/03/27/57/08/360_F_327570873_RzRWwsKMPlMLXcvF2dKVbW0FqcZPw1XE.jpg"
                alt="Instrumentos musicales"
                style={{
                  width: '100vw',
                  maxHeight: '300px',
                  objectFit: 'none',
                  transform: 'scale(0.95)',
                  borderRadius: '10px',
                  marginBottom: '30px'
                }}
      />
      <h2 style={{
        textAlign: 'center',
        marginTop: '10px',
        color: '#3B82F6',
        fontFamily: 'Arial Black'
      }}>
        Gestión de Personas
      </h2>

      {mensaje && (
        <div style={{
          backgroundColor: '#4CAF50',
          color: 'white',
          padding: '10px 20px',
          borderRadius: '5px',
          position: 'fixed',
          top: '20px',
          right: '20px',
          zIndex: 1000,
          boxShadow: '0 2px 10px rgba(0,0,0,0.3)'
        }}>
          {mensaje}
        </div>
      )}

      <PersonaForm
        persona={editingPersona}
        onSubmit={handleFormSubmit}
        onCancel={() => setEditingPersona(null)}
        roles={roles}
      />

      <ul style={{ listStyleType: 'none', padding: 0, width: '100%' }}>
        {personas.map(p => (
          <li key={p.id} style={{
            backgroundColor: '#CBD5E1',
            margin: '10px 0',
            padding: '15px',
            borderRadius: '8px',
            boxShadow: '0 0 5px rgba(0,0,0,0.1)',
            maxWidth: '600px',
            width: '90%',
            marginLeft: 'auto',
            marginRight: 'auto'
          }}>
            <strong>{p.nombre} {p.apellidos}</strong><br />
            <span>{p.correo} - {p.telefono}</span><br />
            <em style={{ color: '#5E35B1' }}>Rol: {obtenerNombreRol(p.idRol)}</em>
            <div style={{ marginTop: '10px' }}>
              <Button
                size="sm"
                style={{
                  backgroundColor: '#3B82F6',
                  borderColor: '#3B82F6',
                  marginRight: '10px'
                }}
                onClick={() => handleEdit(p)}
              >
                ✏️ Editar
              </Button>
              <Button
                size="sm"
                variant="danger"
                onClick={() => confirmarEliminar(p)}
              >
                🗑️ Eliminar
              </Button>
            </div>
          </li>
        ))}
      </ul>

      <ConfirmDialog
        visible={showConfirm}
        message={`¿Estás seguro que quieres eliminar a ${personaToDelete?.nombre} ${personaToDelete?.apellidos}?`}
        onConfirm={handleDelete}
        onCancel={handleCancelDelete}
      />
    </div>
  );
};

export default PersonaList;
