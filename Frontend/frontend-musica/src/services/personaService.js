const baseUrl = 'http://localhost:8080/api/personas';

const getAll = async () => {
  const response = await fetch(baseUrl);
  return response.json();
};

const createPersona = async (persona) => {
  const response = await fetch(baseUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(persona)
  });
  return response.json();
};

const updatePersona = async (id, persona) => {
  const response = await fetch(`${baseUrl}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(persona)
  });
  return response.json();
};

const deletePersona = async (id) => {
  const response = await fetch(`${baseUrl}/${id}`, {
    method: 'DELETE'
  });
  return response.ok;
};

const personasRolesUrl = 'http://localhost:8080/api/personas-roles';

const getPersonasRoles = async () => {
  const response = await fetch(personasRolesUrl);
  if (!response.ok) throw new Error('Error al obtener personas-roles');
  return response.json();
};

const personaService = {
  getAll,
  createPersona,
  updatePersona,
  deletePersona,
  getPersonasRoles
};

export default personaService;
