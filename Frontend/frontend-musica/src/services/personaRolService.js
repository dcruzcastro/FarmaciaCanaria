const baseUrl = 'http://localhost:8080/api/personas-roles';

const getAll = async () => {
  const response = await fetch(baseUrl);
  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(errorText);
  }
  return response.json();
};

const createAsignacion = async (asignacion) => {
  const response = await fetch(baseUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(asignacion)
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(errorText);
  }

  const text = await response.text();
  return text;
};

const deleteAsignacion = async (id) => {
  const response = await fetch(`${baseUrl}/${id}`, {
    method: 'DELETE'
  });
  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(errorText);
  }
  return true;
};

export default {
  getAll,
  createAsignacion,
  deleteAsignacion
};
