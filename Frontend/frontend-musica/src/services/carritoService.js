import React, { createContext, useContext, useState } from 'react';


const CarritoContext = createContext();


export const useCarrito = () => useContext(CarritoContext);


export const CarritoProvider = ({ children }) => {
  const [carrito, setCarrito] = useState([]);

  const agregarAlCarrito = (medicamento) => {
    setCarrito((prevCarrito) => {
      const existente = prevCarrito.find(item => item.id === medicamento.id);
      if (existente) {

        const nuevaCantidad = Math.min(
          existente.cantidad + medicamento.cantidad,
          medicamento.stock
        );
        return prevCarrito.map(item =>
          item.id === medicamento.id
            ? { ...item, cantidad: nuevaCantidad }
            : item
        );
      } else {

        return [...prevCarrito, medicamento];
      }
    });
  };

  const eliminarDelCarrito = (id) => {
    setCarrito((prevCarrito) => prevCarrito.filter(item => item.id !== id));
  };

  const limpiarCarrito = () => {
    setCarrito([]);
  };

const actualizarCantidad = (id, nuevaCantidad) => {
  setCarrito((prevCarrito) =>
    prevCarrito.map((item) =>
      item.id === id ? { ...item, cantidadSeleccionada: nuevaCantidad } : item
    )
  );
};
  return (
    <CarritoContext.Provider
      value={{ carrito, agregarAlCarrito, eliminarDelCarrito, limpiarCarrito, actualizarCantidad }}
    >
      {children}
    </CarritoContext.Provider>
  );
};
