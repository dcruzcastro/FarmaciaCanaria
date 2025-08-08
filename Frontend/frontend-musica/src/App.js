import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Modal } from 'react-bootstrap';

import Inicio from './components/Inicio';
import PersonaList from './components/PersonaList';
import RolList from './components/RolList';
import AsignacionPage from './components/AsignacionPage';
import RegistroForm from './components/RegistroForm';
import MenuAdmin from './components/MenuAdmin';
import MedicamentoList from './components/MedicamentoList';
import CarritoModal from './components/Carrito';
import LoginModal from './components/Login';
import Header from './components/Header';

import { CarritoProvider } from './services/carritoService';

function App() {
  const [mostrarCarrito, setMostrarCarrito] = useState(false);
  const [mostrarRegistro, setMostrarRegistro] = useState(false);
  const [mostrarLogin, setMostrarLogin] = useState(false);

  const cerrarCarrito = () => setMostrarCarrito(false);
  const cerrarRegistro = () => setMostrarRegistro(false);
  const cerrarLogin = () => setMostrarLogin(false);

  const manejarExitoRegistro = () => {
    setMostrarRegistro(false);
  };

  return (
    <CarritoProvider>
      <Router>
        <Header
          onCartClick={() => setMostrarCarrito(true)}
          onRegisterClick={() => setMostrarRegistro(true)}
          onLoginClick={() => setMostrarLogin(true)}
        />

        <CarritoModal show={mostrarCarrito} handleClose={cerrarCarrito} />
        <LoginModal show={mostrarLogin} onClose={cerrarLogin} />


        <Modal show={mostrarRegistro} onHide={cerrarRegistro} centered>
          <Modal.Header closeButton>
            <Modal.Title>Farmacia La Pomada Canaria</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <RegistroForm onSuccess={manejarExitoRegistro} />
          </Modal.Body>
        </Modal>

        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/personas" element={<PersonaList />} />
          <Route path="/roles" element={<RolList />} />
          <Route path="/medicamentos" element={<MedicamentoList />} />
          <Route path="/asignar-roles" element={<AsignacionPage />} />
          <Route path="/registro" element={<RegistroForm onSuccess={manejarExitoRegistro} />} />
          <Route path="/menu-admin" element={<MenuAdmin />} />
        </Routes>
      </Router>
    </CarritoProvider>
  );
}

export default App;
