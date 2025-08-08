const baseUrl = 'http://localhost:8080/api/medicamentos';

const getAll = async () => {
  const response = await fetch(baseUrl);
  return response.json();
};

const createMedicamento = async (medicamento) => {
  const response = await fetch(baseUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(medicamento)
  });
  return response.json();
};

const updateMedicamento = async (id, medicamento) => {
  const response = await fetch(`${baseUrl}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(medicamento)
  });
  return response.json();
};

const deleteMedicamento = async (id) => {
  const response = await fetch(`${baseUrl}/${id}`, {
    method: 'DELETE'
  });
  return response.ok;
};

const medicamentoService = {
  getAll,
  createMedicamento,
  updateMedicamento,
  deleteMedicamento
};

export default medicamentoService;
