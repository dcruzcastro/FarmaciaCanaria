const baseUrl = 'http://localhost:8080/api/medicamento_imagen';

const getAll = async () => {
  const response = await fetch(baseUrl);
  if (!response.ok) throw new Error('Error al obtener medicamento_imagen');
  return response.json();
};

const createMedicamentoImagen = async (medicamentoId, imagenUrl) => {
  const body = { medicamentoId, imagenUrl };
  const response = await fetch(baseUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  });
  if (!response.ok) throw new Error('Error al crear medicamento_imagen');
  return response.text();
};

const updateMedicamentoImagen = async (id, data) => {
  const response = await fetch(`${baseUrl}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  if (!response.ok) throw new Error('Error al actualizar medicamento_imagen');
  return response.text();
};

const deleteMedicamentoImagen = async (id) => {
  const response = await fetch(`${baseUrl}/${id}`, {
    method: 'DELETE'
  });
  if (!response.ok) throw new Error('Error al eliminar medicamento_imagen');
  return response.text();
};

const medicamentoImagenService = {
  getAll,
  createMedicamentoImagen,
  updateMedicamentoImagen,
  deleteMedicamentoImagen
};

export default medicamentoImagenService;
