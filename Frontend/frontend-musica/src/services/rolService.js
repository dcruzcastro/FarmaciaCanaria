const baseUrl = 'http://localhost:8080/api/roles';

const getAll = async () => {
  const response = await fetch(baseUrl);
  if (!response.ok) throw new Error('Error al obtener roles');
  return response.json();  // GET devuelve JSON
};

const createRol = async (rol) => {
  const response = await fetch(baseUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(rol)
  });
  if (!response.ok) throw new Error('Error al crear rol');
  return response.text();  // POST devuelve texto plano
};

const updateRol = async (id, rol) => {
  const response = await fetch(`${baseUrl}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(rol)
  });
  if (!response.ok) throw new Error('Error al actualizar rol');
  return response.text();  // PUT devuelve texto plano
};

const deleteRol = async (id) => {
  const response = await fetch(`${baseUrl}/${id}`, {
    method: 'DELETE'
  });
  if (!response.ok) throw new Error('Error al eliminar rol');
  return response.text();  // DELETE devuelve texto plano
};

const rolService = {
  getAll,
  createRol,
  updateRol,
  deleteRol
};

export default rolService;
