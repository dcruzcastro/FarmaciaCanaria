import React, { useState, useEffect } from 'react';
import { Form, Button, Row, Col } from 'react-bootstrap';

const RolForm = ({ rol, onSubmit, onCancel }) => {
  const [nombre, setNombre] = useState('');
  const [descripcion, setDescripcion] = useState('');

  useEffect(() => {
    if (rol) {
      setNombre(rol.nombre || '');
      setDescripcion(rol.descripcion || '');
    } else {
      setNombre('');
      setDescripcion('');
    }
  }, [rol]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ id: rol?.id, nombre, descripcion });
  };

  return (
    <Form onSubmit={handleSubmit} style={{ maxWidth: '600px', margin: '20px auto' }}>
      <Form.Group as={Row} className="mb-3" controlId="formNombre">
        <Form.Label column sm={3}>
          Nombre
        </Form.Label>
        <Col sm={9}>
          <Form.Control
            type="text"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            placeholder="Ingrese nombre del rol"
            required
          />
        </Col>
      </Form.Group>

      <Form.Group as={Row} className="mb-3" controlId="formDescripcion">
        <Form.Label column sm={3}>
          Descripción
        </Form.Label>
        <Col sm={9}>
          <Form.Control
            as="textarea"
            rows={3}
            value={descripcion}
            onChange={(e) => setDescripcion(e.target.value)}
            placeholder="Ingrese descripción del rol"
            required
          />
        </Col>
      </Form.Group>

      <div className="text-center">
        <Button variant="primary" type="submit" className="me-2">
          {rol ? 'Actualizar' : 'Crear'}
        </Button>
        <Button variant="secondary" onClick={onCancel}>
          Cancelar
        </Button>
      </div>
    </Form>
  );
};

export default RolForm;
