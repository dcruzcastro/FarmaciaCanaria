import React from 'react';
import { Modal, Button, Form } from 'react-bootstrap';
import { useCarrito } from '../services/carritoService';

const Carrito = ({ show, handleClose }) => {
  const { carrito, eliminarDelCarrito, actualizarCantidad } = useCarrito();

  const calcularTotal = () => {
    return carrito.reduce((total, item) => {
      return total + item.precio * item.cantidadSeleccionada;
    }, 0).toFixed(2);
  };

  const handleCantidadChange = (id, nuevaCantidad, stockMax) => {
    if (nuevaCantidad < 1) nuevaCantidad = 1;
    if (nuevaCantidad > stockMax) nuevaCantidad = stockMax;
    actualizarCantidad(id, nuevaCantidad);
  };

  return (
    <Modal show={show} onHide={handleClose} centered size="lg">
      <Modal.Header closeButton style={{ backgroundColor: '#1976D2', color: 'white' }}>
        <Modal.Title>🛒 Carrito de Compras</Modal.Title>
      </Modal.Header>

      <Modal.Body style={{ backgroundColor: '#E3F2FD' }}>
        {carrito.length === 0 ? (
          <p>El carrito está vacío.</p>
        ) : (
          <div className="row">
            {carrito.map((medicamento) => (
              <div className="col-md-6 mb-3" key={medicamento.id}>
                <div className="card h-100 shadow-sm border-0">
                  <img
                    src={medicamento.imagenUrl || '/default-image.jpg'}
                    className="card-img-top"
                    alt={medicamento.nombre}
                    style={{
                      height: '200px',
                      objectFit: 'cover',
                      borderTopLeftRadius: '0.5rem',
                      borderTopRightRadius: '0.5rem'
                    }}
                  />
                  <div className="card-body bg-white">
                    <h5 className="card-title" style={{ color: '#1976D2' }}>
                      {medicamento.nombre}
                    </h5>
                    <Form.Group controlId={`cantidad-${medicamento.id}`}>
                      <Form.Label>Cantidad:</Form.Label>
                      <Form.Control
                        type="number"
                        value={medicamento.cantidadSeleccionada}
                        min={1}
                        max={medicamento.cantidadDisponible || 100}
                        onChange={(e) =>
                          handleCantidadChange(
                            medicamento.id,
                            parseInt(e.target.value, 10),
                            medicamento.cantidadDisponible || 100
                          )
                        }
                        style={{ width: '80px', display: 'inline-block', marginLeft: '10px' }}
                      />
                    </Form.Group>
                    <p className="card-text mt-2">
                      <strong>Precio unitario:</strong> ₡{medicamento.precio.toFixed(2)} <br />
                      <strong>Total:</strong> ₡
                      {(medicamento.precio * medicamento.cantidadSeleccionada).toFixed(2)}
                    </p>
                    <Button
                      size="sm"
                      variant="danger"
                      onClick={() => eliminarDelCarrito(medicamento.id)}
                    >
                      🗑️ Eliminar
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </Modal.Body>

      <Modal.Footer style={{ backgroundColor: '#E3F2FD' }}>
        {carrito.length > 0 && (
          <>
            <h5 className="me-auto text-primary">Total: ₡{calcularTotal()}</h5>
            <Button variant="success" onClick={() => alert('Función de pago pendiente')}>
              Pagar
            </Button>
          </>
        )}
        <Button
          style={{ backgroundColor: '#0288D1', borderColor: '#0288D1' }}
          onClick={handleClose}
        >
          Cerrar
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default Carrito;
