import React, { useEffect, useState } from 'react';
import Button from 'react-bootstrap/Button';
import RolForm from './RolForm';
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
        <Button variant="primary" onClick={onConfirm} style={{ marginRight: '10px' }}>
          Sí
        </Button>
        <Button variant="secondary" onClick={onCancel}>
          No
        </Button>
      </div>
    </div>
  );
};

const RolList = () => {
  const [roles, setRoles] = useState([]);
  const [editingRol, setEditingRol] = useState(null);
  const [mensaje, setMensaje] = useState('');
  const [showConfirm, setShowConfirm] = useState(false);
  const [rolToDelete, setRolToDelete] = useState(null);

  useEffect(() => {
    cargarRoles();
  }, []);

  const cargarRoles = () => {
    rolService.getAll()
      .then(data => setRoles(data))
      .catch(err => console.error(err));
  };

  const mostrarMensaje = (texto) => {
    setMensaje(texto);
    setTimeout(() => setMensaje(''), 3000);
  };

  const confirmarEliminar = (rol) => {
    setRolToDelete(rol);
    setShowConfirm(true);
  };

  const handleDelete = () => {
    if (rolToDelete) {
      rolService.deleteRol(rolToDelete.id)
        .then(() => {
          cargarRoles();
          mostrarMensaje('✅ Rol eliminado con éxito');
          setShowConfirm(false);
          setRolToDelete(null);
        })
        .catch(err => {
          console.error(err);
          setShowConfirm(false);
          setRolToDelete(null);
        });
    }
  };

  const handleCancelDelete = () => {
    setShowConfirm(false);
    setRolToDelete(null);
  };

  const handleEdit = (rol) => {
    setEditingRol(rol);
  };

  const handleFormSubmit = (rol) => {
    if (rol.id) {
      rolService.updateRol(rol.id, rol)
        .then(() => {
          cargarRoles();
          setEditingRol(null);
          mostrarMensaje('✏️ Rol actualizado con éxito');
        });
    } else {
      rolService.createRol(rol)
        .then(() => {
          cargarRoles();
          mostrarMensaje('🎉 Rol creado con éxito');
        });
    }
  };

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: '20px',
        maxWidth: '900px',
        margin: '0 auto'
      }}
    >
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
        marginBottom: '20px',
        color: '#3B82F6',
        fontFamily: 'Arial Black'
      }}>
        Gestión de Roles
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

      <RolForm
        rol={editingRol}
        onSubmit={handleFormSubmit}
        onCancel={() => setEditingRol(null)}
      />

      <ul style={{ listStyleType: 'none', padding: 0, width: '100%' }}>
        {roles.map(r => (
          <li key={r.id} style={{
            backgroundColor: '#CBD5E1',
            margin: '10px 0',
            padding: '10px',
            borderRadius: '8px',
            boxShadow: '0 0 5px rgba(0,0,0,0.1)',
            maxWidth: '600px',
            width: '90%',
            marginLeft: 'auto',
            marginRight: 'auto',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>
            <span><strong>{r.nombre}</strong> - {r.descripcion}</span>
            <div>
              <Button
                variant="primary"
                size="sm"
                style={{ margin: '5px' }}
                onClick={() => handleEdit(r)}
              >
                ✏️ Editar
              </Button>
              <Button
                variant="danger"
                size="sm"
                style={{ margin: '5px' }}
                onClick={() => confirmarEliminar(r)}
              >
                🗑️ Eliminar
              </Button>
            </div>
          </li>
        ))}
      </ul>

      <ConfirmDialog
        visible={showConfirm}
        message={`¿Estás seguro que quieres eliminar el rol "${rolToDelete?.nombre}"?`}
        onConfirm={handleDelete}
        onCancel={handleCancelDelete}
      />
    </div>
  );
};

export default RolList;
