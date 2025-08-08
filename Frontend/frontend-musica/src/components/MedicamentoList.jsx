import React, { useEffect, useState } from 'react';
import Button from 'react-bootstrap/Button';
import MedicamentoForm from './MedicamentoForm';
import medicamentoService from '../services/medicamentoService';
import Header from './Header';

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
        <Button variant="secondary" onClick={onConfirm} style={{ marginRight: '10px', backgroundColor: '#0288D1', borderColor: '#0288D1' }}>
          Sí
        </Button>
        <Button variant="light" onClick={onCancel} style={{ borderColor: '#aaa' }}>
          No
        </Button>
      </div>
    </div>
  );
};

const MedicamentoList = () => {
  const [medicamentos, setMedicamentos] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [editingMedicamento, setEditingMedicamento] = useState(null);
  const [mensaje, setMensaje] = useState('');
  const [showConfirm, setShowConfirm] = useState(false);
  const [medicamentoToDelete, setMedicamentoToDelete] = useState(null);
  const [mostrarRegistro, setMostrarRegistro] = useState(false);
  const [mostrarLogin, setMostrarLogin] = useState(false);

  useEffect(() => {
    cargarMedicamentos();
  }, []);

  const cargarMedicamentos = async () => {
    try {
      const data = await medicamentoService.getAll();
      setMedicamentos(data);
    } catch (error) {
      console.error('Error al cargar medicamentos:', error);
    }
  };

  const mostrarMensaje = (texto) => {
    setMensaje(texto);
    setTimeout(() => setMensaje(''), 3000);
  };

  const confirmarEliminar = (medicamento) => {
    setMedicamentoToDelete(medicamento);
    setShowConfirm(true);
  };

  const handleDelete = () => {
    if (medicamentoToDelete) {
      medicamentoService.deleteMedicamento(medicamentoToDelete.id)
        .then(() => {
          cargarMedicamentos();
          mostrarMensaje('✅ Medicamento eliminado con éxito');
          setShowConfirm(false);
          setMedicamentoToDelete(null);
        })
        .catch(err => {
          console.error(err);
          setShowConfirm(false);
          setMedicamentoToDelete(null);
        });
    }
  };

  const handleCancelDelete = () => {
    setShowConfirm(false);
    setMedicamentoToDelete(null);
  };

  const handleEdit = (medicamento) => {
    setEditingMedicamento(medicamento);
  };

  const handleFormSubmit = (medicamento) => {
    if (medicamento.id) {
      medicamentoService.updateMedicamento(medicamento.id, medicamento)
        .then(() => {
          cargarMedicamentos();
          setEditingMedicamento(null);
          mostrarMensaje('✏️ Medicamento actualizado con éxito');
        });
    } else {
      medicamentoService.createMedicamento(medicamento)
        .then(() => {
          cargarMedicamentos();
          mostrarMensaje('🎉 Medicamento creado con éxito');
        });
    }
  };

  const medicamentosFiltrados = medicamentos.filter(m =>
    m.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
    m.descripcion.toLowerCase().includes(searchTerm.toLowerCase()) ||
    m.dosis.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <>


      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: '20px',
        maxWidth: '900px',
        margin: '0 auto'
      }}>
        <h2 style={{
          textAlign: 'center',
          marginBottom: '20px',
          color: '#0288D1',
          fontFamily: 'Arial Black'
        }}>
          Gestión de Medicamentos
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



        <MedicamentoForm
          medicamento={editingMedicamento}
          onSubmit={handleFormSubmit}
          onCancel={() => setEditingMedicamento(null)}
        />

         <input
                  type="text"
                  placeholder="Buscar medicamento por nombre, dosis o descripción..."
                  value={searchTerm}
                  onChange={e => setSearchTerm(e.target.value)}
                  style={{
                    width: '100%',
                    maxWidth: '600px',
                    padding: '10px',
                    marginBottom: '20px',
                    borderRadius: '6px',
                    border: '1px solid #ccc',
                    fontSize: '16px'
                  }}
                />

        <ul style={{ listStyleType: 'none', padding: 0, width: '100%' }}>
          {medicamentosFiltrados.map(m => (
            <li key={m.id} style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              backgroundColor: '#BBDEFB',
              margin: '10px 0',
              padding: '15px',
              borderRadius: '8px',
              boxShadow: '0 0 5px rgba(0,0,0,0.1)',
              maxWidth: '600px',
              width: '90%',
              marginLeft: 'auto',
              marginRight: 'auto'
            }}>
              {/* Información del medicamento */}
              <div style={{ flex: 2 }}>
                <strong>{m.nombre}</strong> — {m.dosis}<br />
                <em>{m.descripcion}</em><br />
                <span>Cantidad: {m.cantidad} | Precio: ₡{m.precio.toFixed(2)}</span>
                <div style={{ marginTop: '10px' }}>
                  <Button
                    size="sm"
                    style={{
                      backgroundColor: '#0288D1',
                      borderColor: '#0288D1',
                      marginRight: '10px'
                    }}
                    onClick={() => handleEdit(m)}
                  >
                    ✏️ Editar
                  </Button>
                  <Button
                    size="sm"
                    variant="danger"
                    onClick={() => confirmarEliminar(m)}
                  >
                    🗑️ Eliminar
                  </Button>
                </div>
              </div>

              {/* Imagen del medicamento */}
              <div style={{
                flex: 1,
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                paddingLeft: '15px'
              }}>
                {m.url ? (
                  <img
                    src={m.url}
                    alt={`Imagen de ${m.nombre}`}
                    style={{ maxWidth: '100px', maxHeight: '100px', objectFit: 'contain', borderRadius: '6px' }}
                  />
                ) : (
                  <span style={{ color: '#888' }}>Sin imagen</span>
                )}
              </div>
            </li>

          ))}
        </ul>

        <ConfirmDialog
          visible={showConfirm}
          message={`¿Estás seguro que quieres eliminar el medicamento "${medicamentoToDelete?.nombre}"?`}
          onConfirm={handleDelete}
          onCancel={handleCancelDelete}
        />
      </div>
    </>
  );
};

export default MedicamentoList;
