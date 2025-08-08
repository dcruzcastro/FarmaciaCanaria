const baseUrl = 'http://localhost:8080/api/personas-roles';

const getAll = async () => {
  const response = await fetch(baseUrl);
  return response.json();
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
  return response.text(); // O response.json() si tu backend retorna JSON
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
