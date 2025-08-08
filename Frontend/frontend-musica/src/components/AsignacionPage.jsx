import React, { useEffect, useState } from 'react';
import asignacionService from '../services/asignacionService';
import personaService from '../services/personaService';
import rolService from '../services/rolService';
import AsignacionForm from './AsignacionForm';

const AsignacionPage = () => {
  const [asignaciones, setAsignaciones] = useState([]);
  const [personas, setPersonas] = useState([]);
  const [roles, setRoles] = useState([]);
  const [asignacionSeleccionada, setAsignacionSeleccionada] = useState(null);
  const [mensaje, setMensaje] = useState('');

  // Cargar datos iniciales
  useEffect(() => {
    cargarDatos();
  }, []);

  const cargarDatos = () => {
    asignacionService.getAll()
      .then(data => setAsignaciones(Array.isArray(data) ? data : []))
      .catch(() => setMensaje('Error cargando asignaciones'));

    personaService.getAll()
      .then(setPersonas)
      .catch(() => setMensaje('Error cargando personas'));

    rolService.getAll()
      .then(setRoles)
      .catch(() => setMensaje('Error cargando roles'));
  };

  const mostrarMensaje = (texto) => {
    setMensaje(texto);
    setTimeout(() => setMensaje(''), 3000);
  };

  // Crear o actualizar asignación
  const handleSubmit = (datos, id = null) => {
    const prom = id
      ? asignacionService.updateAsignacion(id, datos)
      : asignacionService.createAsignacion(datos);

    prom.then(() => {
      mostrarMensaje(id ? 'Asignación actualizada' : 'Asignación creada');
      setAsignacionSeleccionada(null);
      cargarDatos();
    }).catch(() => mostrarMensaje('Error guardando asignación'));
  };

  // Editar (carga datos en form)
  const handleEditar = (asignacion) => {
    setAsignacionSeleccionada(asignacion);
  };

  // Eliminar
  const handleEliminar = (id) => {
    if (window.confirm('¿Eliminar esta asignación?')) {
      asignacionService.deleteAsignacion(id)
        .then(() => {
          mostrarMensaje('Asignación eliminada');
          cargarDatos();
        })
        .catch(() => mostrarMensaje('Error eliminando asignación'));
    }
  };

  // Cancelar edición / crear nuevo
  const handleCancel = () => {
    setAsignacionSeleccionada(null);
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4 text-center">Administrar Asignaciones</h2>

      {mensaje && (
        <div className="alert alert-success text-center" role="alert">
          {mensaje}
        </div>
      )}

      <div className="row">
        {/* Lista asignaciones */}
        <div className="col-md-7 mb-4">
          <table className="table table-bordered">
            <thead className="table-light">
              <tr>
                <th>Persona</th>
                <th>Rol</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {asignaciones.length === 0 && (
                <tr>
                  <td colSpan="3" className="text-center">No hay asignaciones</td>
                </tr>
              )}
              {asignaciones.map(a => (
                <tr key={a.id}>
                  <td>{a.persona.nombre} {a.persona.apellidos}</td>
                  <td>{a.rol.nombre}</td>
                  <td>
                    <button
                      className="btn btn-sm btn-primary me-2"
                      onClick={() => handleEditar(a)}
                    >
                      Editar
                    </button>
                    <button
                      className="btn btn-sm btn-danger"
                      onClick={() => handleEliminar(a.id)}
                    >
                      Eliminar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Formulario */}
        <div className="col-md-5">
          <AsignacionForm
            personas={personas}
            roles={roles}
            asignacion={asignacionSeleccionada}
            onSubmit={handleSubmit}
            onCancel={handleCancel}
          />
        </div>
      </div>
    </div>
  );
};

export default AsignacionPage;
