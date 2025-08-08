import React, { useState } from 'react';
import { Modal } from 'react-bootstrap';
import RegistroForm from './RegistroForm';
import LoginModal from './Login';
import MedicamentoShop from './MedicamentoShop';

const Inicio = () => {
  const [mostrarRegistro, setMostrarRegistro] = useState(false);
  const [mostrarLogin, setMostrarLogin] = useState(false);

  const manejarExitoRegistro = () => {
    setMostrarRegistro(false);
  };

  const cerrarLogin = () => {
    setMostrarLogin(false);
  };

  return (
    <div style={{ textAlign: 'center', padding: '30px' }}>
      <h1 style={{ color: '#1976D2', marginBottom: '20px' }}>
        ¡Bienvenido/a a la Farmacia La Pomada Canaria!
      </h1>

      <MedicamentoShop />

      {/* Modal de Registro */}
      <Modal show={mostrarRegistro} onHide={() => setMostrarRegistro(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Farmacia La Pomada Canaria</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <RegistroForm onSuccess={manejarExitoRegistro} />
        </Modal.Body>
      </Modal>

      {/* Modal de Login */}
      <LoginModal show={mostrarLogin} onClose={cerrarLogin} />
    </div>
  );
};

export default Inicio;
