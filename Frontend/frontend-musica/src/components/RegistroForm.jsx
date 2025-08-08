import React, { useState } from 'react';
import personaService from '../services/personaService';
import Swal from 'sweetalert2';
import { useNavigate } from 'react-router-dom';

const RegistroForm = ({ onSuccess }) => {
  const [formData, setFormData] = useState({
    nombre: '',
    apellidos: '',
    correo: '',
    telefono: '',
    contrasena: '',
    idRol: 2, // ID de rol de usuario regular
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    personaService.createPersona(formData)
      .then(() => {
        localStorage.setItem('usuarioLogueado', JSON.stringify(formData));

        Swal.fire({
          icon: 'success',
          title: 'Registro exitoso',
          text: `¡Bienvenido, ${formData.nombre}!`,
          confirmButtonColor: '#7E57C2'
        }).then(() => {
          if (onSuccess) {
            onSuccess(); // Cierra el modal
          } else {
            navigate('/');
          }
        });
      })
      .catch(err => {
        console.error(err);
        Swal.fire({
          icon: 'error',
          title: 'Registro fallido',
          text: '❌ Error al registrar usuario. Intente de nuevo.',
          confirmButtonColor: '#d33'
        });
      });
  };

  return (
    <form onSubmit={handleSubmit} style={formStyle}>
      <h3 style={{ color: '#3B82F6', marginBottom: '20px' }}>Registro de Usuario</h3>

      {['nombre', 'apellidos', 'correo', 'telefono', 'contrasena'].map((field) => (
        <div key={field} style={{ marginBottom: '15px' }}>
          <label style={{ fontWeight: 'bold' }}>
            {field === 'contrasena' ? 'Contraseña' : field.charAt(0).toUpperCase() + field.slice(1)}:
          </label><br />
          <input
            type={
              field === 'correo' ? 'email' :
              field === 'telefono' ? 'tel' :
              field === 'contrasena' ? 'password' : 'text'
            }
            name={field}
            value={formData[field]}
            onChange={handleChange}
            required
            style={inputStyle}
          />
        </div>
      ))}

      <button type="submit" style={buttonStyle}>Registrarse</button>
    </form>
  );
};

// 🎨 Estilos
const formStyle = {
  backgroundColor: '#ffffff',
  padding: '30px',
  borderRadius: '12px',
  maxWidth: '480px',
  width: '100%',
  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)',
  textAlign: 'left',
  margin: 'auto',
  fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  color: '#1E293B' // azul oscuro para el texto
};

const inputStyle = {
  width: '100%',
  padding: '12px 14px',
  borderRadius: '8px',
  border: '1px solid #CBD5E1', // gris-azulado claro
  fontSize: '15px',
  marginBottom: '16px',
  outlineColor: '#3B82F6', // azul en foco
  boxSizing: 'border-box'
};

const buttonStyle = {
  padding: '12px 20px',
  backgroundColor: '#3B82F6', // azul principal
  color: '#ffffff',
  border: 'none',
  borderRadius: '8px',
  cursor: 'pointer',
  fontSize: '16px',
  fontWeight: '500',
  width: '100%',
  transition: 'background-color 0.3s ease'
};

const buttonHoverStyle = {
  backgroundColor: '#2563EB' // azul oscuro al pasar el mouse
};



export default RegistroForm;
