import React, { useEffect, useState } from 'react';
import Button from 'react-bootstrap/Button';
import medicamentoService from '../services/medicamentoService';
import { useCarrito } from '../services/carritoService';

const MedicamentoShop = () => {
  const [medicamentos, setMedicamentos] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [cantidades, setCantidades] = useState({});
  const { agregarAlCarrito } = useCarrito();

  useEffect(() => {
    const cargarMedicamentos = async () => {
      try {
        const data = await medicamentoService.getAll();
        setMedicamentos(data);
        const initialCantidades = {};
        data.forEach(m => {
          initialCantidades[m.id] = 1;
        });
        setCantidades(initialCantidades);
      } catch (error) {
        console.error('Error al cargar medicamentos:', error);
      }
    };
    cargarMedicamentos();
  }, []);

  const handleCantidadChange = (id, nuevaCantidad) => {
    if (nuevaCantidad < 1) return;
    setCantidades(prev => ({
      ...prev,
      [id]: nuevaCantidad
    }));
  };

  const handleAgregarAlCarrito = (medicamento) => {
    const cantidad = cantidades[medicamento.id] || 1;

    agregarAlCarrito({
      id: medicamento.id,
      nombre: medicamento.nombre,
      precio: medicamento.precio,
      cantidadSeleccionada: cantidad,
      imagenUrl: medicamento.url
    });
  };

  const medicamentosFiltrados = medicamentos.filter(m =>
    m.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
    m.descripcion.toLowerCase().includes(searchTerm.toLowerCase()) ||
    m.dosis.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      padding: '20px',
      maxWidth: '900px',
      margin: '0 auto'
    }}>
      <h2 style={{
        textAlign: 'center',
        marginBottom: '20px',
        color: '#0288D1',
        fontFamily: 'Arial Black'
      }}>
        Comprar Medicamentos
      </h2>

      <input
        type="text"
        placeholder="Buscar medicamento por nombre, dosis o descripción..."
        value={searchTerm}
        onChange={e => setSearchTerm(e.target.value)}
        style={{
          width: '100%',
          maxWidth: '600px',
          padding: '10px',
          marginBottom: '20px',
          borderRadius: '6px',
          border: '1px solid #ccc',
          fontSize: '16px'
        }}
      />

      <ul style={{ listStyleType: 'none', padding: 0, width: '100%' }}>
        {medicamentosFiltrados.map(m => (
          <li key={m.id} style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            backgroundColor: '#E3F2FD',
            margin: '10px 0',
            padding: '15px',
            borderRadius: '8px',
            boxShadow: '0 0 5px rgba(0,0,0,0.1)',
            maxWidth: '600px',
            width: '90%',
            marginLeft: 'auto',
            marginRight: 'auto'
          }}>
            <div style={{ flex: 2 }}>
              <strong>{m.nombre}</strong> — {m.dosis}<br />
              <em>{m.descripcion}</em><br />
              <span>Cantidad disponible: {m.cantidad} | Precio: ₡{m.precio.toFixed(2)}</span>
              <div style={{ marginTop: '10px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <input
                  type="number"
                  min="1"
                  max={m.cantidad}
                  value={cantidades[m.id] || 1}
                  onChange={(e) => {
                    let val = parseInt(e.target.value, 10);
                    if (isNaN(val) || val < 1) val = 1;
                    else if (val > m.cantidad) val = m.cantidad;
                    handleCantidadChange(m.id, val);
                  }}
                  style={{ width: '60px', textAlign: 'center' }}
                />

                <Button
                  size="sm"
                  style={{
                    backgroundColor: '#0288D1',
                    borderColor: '#0288D1',
                    marginLeft: '20px'
                  }}
                  onClick={() => handleAgregarAlCarrito(m)}
                >
                  🛒 Agregar al carrito
                </Button>
              </div>
            </div>

            <div style={{
              flex: 1,
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              paddingLeft: '15px'
            }}>
              {m.url ? (
                <img
                  src={m.url}
                  alt={`Imagen de ${m.nombre}`}
                  style={{
                    maxWidth: '100px',
                    maxHeight: '100px',
                    objectFit: 'contain',
                    borderRadius: '6px'
                  }}
                />
              ) : (
                <span style={{ color: '#888' }}>Sin imagen</span>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default MedicamentoShop;
