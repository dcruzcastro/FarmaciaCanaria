import React, { useState, useEffect } from 'react';
import Button from 'react-bootstrap/Button';

const PersonaForm = ({ persona, onSubmit, onCancel, roles }) => {
 const [formData, setFormData] = useState({
   id: '',
   nombre: '',
   apellidos: '',
   correo: '',
   telefono: '',
   contrasena: '',
   idRol: '',
 });

 useEffect(() => {
   if (persona) {
     setFormData({
       id: persona.id || '',
       nombre: persona.nombre || '',
       apellidos: persona.apellidos || '',
       correo: persona.correo || '',
       telefono: persona.telefono || '',
       contrasena: '', //
       idRol: persona.idRol || '',
     });
   } else {
     setFormData({
       id: '',
       nombre: '',
       apellidos: '',
       correo: '',
       telefono: '',
       contrasena: '',
       idRol: '',
     });
   }
 }, [persona]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const personaParaEnviar = {
      id: formData.id,
      nombre: formData.nombre,
      apellidos: formData.apellidos,
      correo: formData.correo,
      telefono: formData.telefono,
      idRol: formData.idRol,
    };

    onSubmit(personaParaEnviar);
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        backgroundColor: '#CBD5E1',
        padding: '20px',
        borderRadius: '10px',
        width: '100%',
        maxWidth: '600px',
        marginBottom: '25px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
      }}
    >
      <h4 style={{ color: '#3B82F6', marginBottom: '20px' }}>
        {formData.id ? 'Editar Persona' : 'Crear Persona'}
      </h4>

      {['nombre', 'apellidos', 'correo', 'telefono'].map((field) => (
        <div key={field} style={{ marginBottom: '15px' }}>
          <label style={{ fontWeight: 'bold' }}>{field.charAt(0).toUpperCase() + field.slice(1)}:</label><br />
          <input
            type={field === 'correo' ? 'email' : field === 'telefono' ? 'tel' : 'text'}
            name={field}
            value={formData[field]}
            onChange={handleChange}
            required
            style={{
              width: '100%',
              padding: '10px',
              borderRadius: '6px',
              border: '1px solid #ccc'
            }}
          />
        </div>
      ))}

      <div style={{ marginBottom: '20px' }}>
        <label style={{ fontWeight: 'bold' }}>Rol:</label><br />
        <select
          name="idRol"
          value={formData.idRol}
          onChange={handleChange}
          required
          style={{
            width: '100%',
            padding: '10px',
            borderRadius: '6px',
            border: '1px solid #ccc'
          }}
        >
          <option value="">-- Selecciona un rol --</option>
          {roles.map(r => (
            <option key={r.id} value={r.id}>
              {r.nombre}
            </option>
          ))}
        </select>
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
        <Button
          variant="secondary"
          type="button"
          onClick={onCancel}

        >
          Cancelar
        </Button>
        <Button
          variant="secondary"
          type="submit"
          style={{
            backgroundColor: '#3B82F6',
            borderColor: '#CBD5E1'
          }}
        >
          Guardar
        </Button>
      </div>
    </form>
  );
};

export default PersonaForm;
