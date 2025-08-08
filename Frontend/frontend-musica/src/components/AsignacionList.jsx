// src/services/asignacionService.js

const baseUrl = 'http://localhost:8080/api/personas-roles';

const getAll = async () => {
  const response = await fetch(baseUrl);
  const data = await response.json();

  // Si la respuesta contiene una lista directamente
  if (Array.isArray(data)) {
    return data;
  }

  // Si la respuesta viene en un objeto con clave "asignaciones"
  if (data && Array.isArray(data.asignaciones)) {
    return data.asignaciones;
  }

  // Si la estructura es inesperada, retornar arreglo vacío
  console.error('⚠️ Estructura inesperada en getAll:', data);
  return [];
};

const createAsignacion = async (asignacion) => {
  const response = await fetch(baseUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(asignacion),
  });
  return response.json();
};

const updateAsignacion = async (id, asignacion) => {
  const response = await fetch(`${baseUrl}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(asignacion),
  });
  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.message || 'Error al actualizar asignación');
  }
  return response.json(); // <-- mejor usar json() si el backend lo soporta
};

const deleteAsignacion = async (id) => {
  const response = await fetch(`${baseUrl}/${id}`, {
    method: 'DELETE',
  });
  return response.ok;
};

export default {
  getAll,
  createAsignacion,
  updateAsignacion,
  deleteAsignacion,
};
