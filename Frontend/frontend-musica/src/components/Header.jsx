import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaShoppingCart } from 'react-icons/fa';
import { useCarrito } from '../services/carritoService';

const Header = ({ onLoginClick, onRegisterClick, onCartClick }) => {
  const navigate = useNavigate();
  const [usuarioLogueado, setUsuarioLogueado] = useState(null);
  const { carrito } = useCarrito();

  useEffect(() => {
    const usuario = JSON.parse(sessionStorage.getItem('usuarioLogueado'));
    setUsuarioLogueado(usuario);
  }, []);

  const handleLogoClick = () => {
    navigate('/');
  };

  const goToPerfil = () => {
    navigate('/perfil');
  };

  const goToMedicamentos = () => {
    navigate('/medicamentos');
  };

  const handleLogout = () => {
    sessionStorage.removeItem('usuarioLogueado');
    setUsuarioLogueado(null);
    navigate('/');
  };

  return (
    <>
      <header style={headerStyle}>
        <div onClick={handleLogoClick} style={logoStyle}>
          <img src="/favicon.png" alt="Logo" style={{ height: '40px', marginRight: '10px' }} />
          <span style={{ fontWeight: 'bold', fontSize: '20px', color: '#1976D2' }}>
            Farmacia La Pomada Canaria
          </span>
        </div>

        <nav style={navStyle}>
          {usuarioLogueado ? (
            <>
              <button onClick={goToPerfil} style={navButtonStyle}>Mi Perfil</button>
              <button onClick={handleLogout} style={navButtonStyle}>Cerrar Sesión</button>
            </>
          ) : (
            <>
              <button onClick={onRegisterClick} style={navButtonStyle}>Registrarse</button>
              <button onClick={onLoginClick} style={navButtonStyle}>Iniciar Sesión</button>
            </>
          )}
          <button onClick={onCartClick} style={cartButtonStyle}>
            <FaShoppingCart size={20} />
            {carrito.length > 0 && (
              <span style={cartBadgeStyle}>{carrito.length}</span>
            )}
          </button>
        </nav>
      </header>

      <div style={bannerContainerStyle}>
        <img
          src="https://t3.ftcdn.net/jpg/03/27/57/08/360_F_327570873_RzRWwsKMPlMLXcvF2dKVbW0FqcZPw1XE.jpg"
          alt="Medicamentos"
          style={bannerImageStyle}
        />
      </div>
    </>
  );
};

const headerStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: '15px 30px',
  backgroundColor: '#E3F2FD',
  borderBottom: '2px solid #90CAF9',
  position: 'sticky',
  top: 0,
  zIndex: 1000
};

const logoStyle = {
  display: 'flex',
  alignItems: 'center',
  cursor: 'pointer'
};

const navStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '15px'
};

const navButtonStyle = {
  backgroundColor: '#0288D1',
  color: 'white',
  border: 'none',
  borderRadius: '5px',
  padding: '10px 15px',
  cursor: 'pointer',
  fontSize: '14px'
};

const cartButtonStyle = {
  position: 'relative',
  backgroundColor: '#0288D1',
  color: 'white',
  border: 'none',
  borderRadius: '5px',
  padding: '10px 15px',
  cursor: 'pointer',
  fontSize: '14px'
};

const cartBadgeStyle = {
  position: 'absolute',
  top: '5px',
  right: '5px',
  backgroundColor: 'red',
  color: 'white',
  borderRadius: '50%',
  padding: '2px 6px',
  fontSize: '12px',
  fontWeight: 'bold'
};

const bannerContainerStyle = {
  width: '100%',
  display: 'flex',
  justifyContent: 'center',
  backgroundColor: '#f5f5f5'
};

const bannerImageStyle = {
  width: '100%',
  maxWidth: '1400px',
  height: '300px',
  objectFit: 'cover',
  borderRadius: '10px',
  margin: '20px auto'
};

export default Header;
