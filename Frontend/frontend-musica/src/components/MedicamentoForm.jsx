import React, { useState, useEffect } from 'react';
import Button from 'react-bootstrap/Button';

const MedicamentoForm = ({ medicamento, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    id: '',
    nombre: '',
    dosis: '',
    cantidad: '',
    descripcion: '',
    precio: '',
    url: ''
  });

  useEffect(() => {
    if (medicamento) {
      setFormData({
        id: medicamento.id || '',
        nombre: medicamento.nombre || '',
        dosis: medicamento.dosis || '',
        cantidad: medicamento.cantidad ?? '',
        descripcion: medicamento.descripcion || '',
        precio: medicamento.precio ?? '',
        url: medicamento.url || ''
      });
    } else {
      setFormData({
        id: '',
        nombre: '',
        dosis: '',
        cantidad: '',
        descripcion: '',
        precio: '',
        url: ''
      });
    }
  }, [medicamento]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData(prev => ({
      ...prev,
      [name]: ['cantidad', 'precio'].includes(name)
        ? (value === '' ? '' : Number(value))
        : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const medicamentoParaEnviar = {
      id: formData.id,
      nombre: formData.nombre,
      dosis: formData.dosis,
      cantidad: Number(formData.cantidad),
      descripcion: formData.descripcion,
      precio: Number(formData.precio),
      url: formData.url
    };

    onSubmit(medicamentoParaEnviar);
  };

  const clearForm = () => {
    setFormData({
      id: '',
      nombre: '',
      dosis: '',
      cantidad: '',
      descripcion: '',
      precio: '',
      url: ''
    });
    if (onCancel) onCancel();
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        backgroundColor: '#E3F2FD',
        padding: '20px',
        borderRadius: '10px',
        width: '100%',
        maxWidth: '600px',
        marginBottom: '25px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
      }}
    >
      <h4 style={{ color: '#0288D1', marginBottom: '20px' }}>
        {formData.id ? 'Editar Medicamento' : 'Crear Medicamento'}
      </h4>

      {['nombre', 'dosis', 'descripcion'].map(field => (
        <div key={field} style={{ marginBottom: '15px' }}>
          <label style={{ fontWeight: 'bold' }}>
            {field.charAt(0).toUpperCase() + field.slice(1)}:
          </label><br />
          <input
            type="text"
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

      <div style={{ marginBottom: '15px' }}>
        <label style={{ fontWeight: 'bold' }}>Cantidad:</label><br />
        <input
          type="number"
          name="cantidad"
          value={formData.cantidad}
          onChange={handleChange}
          min="0"
          required
          style={{
            width: '100%',
            padding: '10px',
            borderRadius: '6px',
            border: '1px solid #ccc'
          }}
        />
      </div>

      <div style={{ marginBottom: '15px' }}>
        <label style={{ fontWeight: 'bold' }}>Precio:</label><br />
        <input
          type="number"
          name="precio"
          value={formData.precio}
          onChange={handleChange}
          min="0"
          step="0.01"
          required
          style={{
            width: '100%',
            padding: '10px',
            borderRadius: '6px',
            border: '1px solid #ccc'
          }}
        />
      </div>

      <div style={{ marginBottom: '15px' }}>
        <label style={{ fontWeight: 'bold' }}>URL de Imagen:</label><br />
        <input
          type="url"
          name="url"
          value={formData.url}
          onChange={handleChange}
          placeholder="https://ejemplo.com/imagen.jpg"
          style={{
            width: '100%',
            padding: '10px',
            borderRadius: '6px',
            border: '1px solid #ccc'
          }}
        />
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
        <Button variant="secondary" type="button" onClick={clearForm}>
          Cancelar
        </Button>
        <Button
          variant="secondary"
          type="submit"
          style={{
            backgroundColor: '#0288D1',
            borderColor: '#E3F2FD',
            color: 'white'
          }}
        >
          Guardar
        </Button>
      </div>
    </form>
  );
};

export default MedicamentoForm;
