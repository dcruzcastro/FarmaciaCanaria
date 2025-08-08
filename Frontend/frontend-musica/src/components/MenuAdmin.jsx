import React from 'react';
import { useNavigate } from 'react-router-dom';

const Inicio = () => {
  const navigate = useNavigate();

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      height: '100vh',
      backgroundColor: '#f0f0f0',
      fontFamily: 'Arial, sans-serif',
      padding: '20px'
    }}>
      <h1 style={{ marginBottom: '40px', color: '#2563EB' }}>
        Farmacia - Panel de Control
      </h1>

      <button
        onClick={() => navigate('/personas')}
        style={buttonStyle}
      >
        Gestionar Personas
      </button>

      <button
        onClick={() => navigate('/roles')}
        style={buttonStyle}
      >
        Gestionar Roles
      </button>

      <button
        onClick={() => navigate('/asignar-roles')}
        style={buttonStyle}
      >
        Asignar Roles a Personas
      </button>

       <button
              onClick={() => navigate('/medicamentos')}
              style={buttonStyle}
       >
       Gestionar Medicamentos
       </button>

        <button
               onClick={() => navigate('/asignar-roles')}
               style={buttonStyle}
        >
        Gestionar Órdenes
        </button>
    </div>
  );
};

const buttonStyle = {
  width: '250px',
  padding: '15px',
  margin: '10px',
  fontSize: '18px',
  cursor: 'pointer',
  borderRadius: '8px',
  border: 'none',
  backgroundColor: '#3B82F6',
  color: 'white',
  boxShadow: '0 4px 8px rgba(74, 20, 140, 0.4)',
  transition: 'background-color 0.3s ease',
};

export default Inicio;
