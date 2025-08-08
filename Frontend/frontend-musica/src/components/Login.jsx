import React, { useState } from 'react';
import { Modal, Button, InputGroup, FormControl } from 'react-bootstrap';
import personaService from '../services/personaService';
import Swal from 'sweetalert2';
import { useNavigate } from 'react-router-dom';
import { FaEye, FaEyeSlash } from 'react-icons/fa';

const LoginModal = ({ show, onClose }) => {
  const [correo, setCorreo] = useState('');
  const [contrasena, setContrasena] = useState('');
  const [mostrarContrasena, setMostrarContrasena] = useState(false);
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    personaService.getAll() //
      .then(personas => {
        const usuario = personas.find(p => p.correo === correo && p.contrasena === contrasena);

        if (usuario) {
          sessionStorage.setItem('usuarioLogueado', JSON.stringify(usuario));

          Swal.fire({
            icon: 'success',
            title: 'Inicio de sesión exitoso',
            text: `¡Bienvenido, ${usuario.nombre}!`,
            confirmButtonColor: '#3B82F6'
          }).then(() => {
            onClose();
            navigate('/menu-admin'); //
          });
        } else {
          Swal.fire({
            icon: 'error',
            title: 'Error de autenticación',
            text: 'Correo o contraseña incorrectos',
            confirmButtonColor: '#3B82F6'
          });
        }
      })
      .catch(err => {
        console.error(err);
        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: 'No se pudo iniciar sesión',
          confirmButtonColor: '#3B82F6'
        });
      });
  };

  return (
    <Modal show={show} onHide={onClose} centered>
      <Modal.Header closeButton>
        <Modal.Title>Iniciar Sesión</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <form onSubmit={handleLogin}>
          <div className="mb-3">
            <label>Correo:</label>
            <input
              type="email"
              value={correo}
              onChange={(e) => setCorreo(e.target.value)}
              required
              className="form-control"
            />
          </div>

          <div className="mb-3">
            <label>Contraseña:</label>
            <InputGroup>
              <FormControl
                type={mostrarContrasena ? 'text' : 'password'}
                value={contrasena}
                onChange={(e) => setContrasena(e.target.value)}
                required
              />
              <Button
                variant="outline-secondary"
                onClick={() => setMostrarContrasena(prev => !prev)}
                tabIndex={-1}
              >
                {mostrarContrasena ? <FaEyeSlash /> : <FaEye />}
              </Button>
            </InputGroup>
          </div>

          <Button
            variant="primary"
            type="submit"
            style={{ backgroundColor: '#0288D1', borderColor: '#0288D1' }}
          >
            Iniciar sesión
          </Button>
        </form>
      </Modal.Body>
    </Modal>
  );
};

export default LoginModal;
