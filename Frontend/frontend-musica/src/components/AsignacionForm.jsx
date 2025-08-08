import React, { useEffect, useState } from 'react';

const AsignacionForm = ({ personas = [], roles = [], asignacion = null, onSubmit, onCancel }) => {
  const [personaId, setPersonaId] = useState('');
  const [rolId, setRolId] = useState('');
  const [mensaje, setMensaje] = useState('');

  useEffect(() => {
    if (asignacion) {
      setPersonaId(asignacion.persona.id.toString());
      setRolId(asignacion.rol.id.toString());
    } else {
      setPersonaId('');
      setRolId('');
    }
  }, [asignacion]);

  // Limpiar mensaje automáticamente después de 3 segundos
  useEffect(() => {
    if (!mensaje) return;
    const timeoutId = setTimeout(() => setMensaje(''), 3000);
    return () => clearTimeout(timeoutId);
  }, [mensaje]);

  const mostrarMensaje = (texto) => {
    setMensaje(texto);
  };

  const handleSubmit = (e) => {
    e.preventDefault();


    const datos = {
      persona: { id: parseInt(personaId, 10) },
      rol: { id: parseInt(rolId, 10) }
    };

    if (asignacion && asignacion.id) {
      onSubmit(datos, asignacion.id);
    } else {
      onSubmit(datos);
    }
  };

  return (
    <div style={{ maxWidth: 500, margin: '20px auto', padding: 20, border: '1px solid #ccc', borderRadius: 8 }}>
      <h3 style={{ textAlign: 'center', color: '#4A148C' }}>
        {asignacion ? 'Editar Asignación' : 'Asignar Rol a Persona'}
      </h3>

      {mensaje && (
        <div style={{
          backgroundColor: '#4CAF50',
          color: 'white',
          padding: '10px 20px',
          borderRadius: 5,
          marginBottom: 15,
          textAlign: 'center'
        }}>
          {mensaje}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: 15 }}>
          <label>Persona:</label><br />
          <select
            value={personaId}
            onChange={e => setPersonaId(e.target.value)}
            style={{ width: '100%', padding: 8 }}
            disabled={!!asignacion} // opcional: no permitir cambiar persona al editar
          >
            <option value="">-- Selecciona Persona --</option>
            {personas.map(p => (
              <option key={p.id} value={p.id}>
                {p.nombre} {p.apellidos}
              </option>
            ))}
          </select>
        </div>

        <div style={{ marginBottom: 15 }}>
          <label>Rol:</label><br />
          <select
            value={rolId}
            onChange={e => setRolId(e.target.value)}
            style={{ width: '100%', padding: 8 }}
          >
            <option value="">-- Selecciona Rol --</option>
            {roles.map(r => (
              <option key={r.id} value={r.id}>
                {r.nombre}
              </option>
            ))}
          </select>
        </div>

        <button
          type="submit"
          style={{
            width: '100%',
            backgroundColor: '#4A148C',
            color: 'white',
            padding: 10,
            border: 'none',
            borderRadius: 5,
            cursor: 'pointer'
          }}
        >
          {asignacion ? 'Actualizar Asignación' : 'Asignar Rol'}
        </button>

        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            style={{
              marginTop: 10,
              width: '100%',
              backgroundColor: '#777',
              color: 'white',
              padding: 10,
              border: 'none',
              borderRadius: 5,
              cursor: 'pointer'
            }}
          >
            Cancelar
          </button>
        )}

      </form>
    </div>
  );
};

export default AsignacionForm;
