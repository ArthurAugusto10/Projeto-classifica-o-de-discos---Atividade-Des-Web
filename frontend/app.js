// URL da nossa API backend
const API_URL = 'http://localhost:3000/api/disks';

// Elementos do DOM
const form = document.getElementById('disk-form');
const diskList = document.getElementById('disk-list');
const diskIdInput = document.getElementById('disk-id');
const submitButton = document.getElementById('submit-button');
const cancelButton = document.getElementById('cancel-button');

// Função para formatar preço
const formatPrice = (price) => `R$ ${price.toFixed(2).replace('.', ',')}`;

// READ: Buscar todos os discos e popular a tabela
const fetchDisks = async () => {
  try {
    const response = await fetch(API_URL);
    const disks = await response.json();

    // Limpar a lista atual
    diskList.innerHTML = '';

    // Adicionar cada disco à tabela
    disks.forEach(disk => {
      const row = document.createElement('tr');
      row.innerHTML = `
        <td>${disk.title}</td>
        <td>${disk.artist}</td>
        <td>${disk.year}</td>
        <td>${disk.format}</td>
        <td>${formatPrice(disk.price)}</td>
        <td>
          <button class="action-btn edit-btn" data-id="${disk._id}">Editar</button>
          <button class="action-btn delete-btn" data-id="${disk._id}">Excluir</button>
        </td>
      `;
      diskList.appendChild(row);
    });
  } catch (error) {
    console.error('Erro ao buscar discos:', error);
  }
};

// Função para popular o formulário para edição
const loadDiskForEdit = async (id) => {
  try {
    const response = await fetch(`${API_URL}/${id}`);
    const disk = await response.json();

    // Preencher o formulário
    diskIdInput.value = disk._id;
    document.getElementById('title').value = disk.title;
    document.getElementById('artist').value = disk.artist;
    document.getElementById('year').value = disk.year;
    document.getElementById('genre').value = disk.genre;
    document.getElementById('format').value = disk.format;
    document.getElementById('price').value = disk.price;

    // Atualizar UI dos botões
    submitButton.textContent = 'Atualizar';
    cancelButton.style.display = 'inline-block';

    // Rolar para o topo (útil em telas pequenas)
    window.scrollTo(0, 0);

  } catch (error) {
    console.error('Erro ao carregar disco para edição:', error);
  }
};

// Função para limpar o formulário e resetar os botões
const resetForm = () => {
  form.reset();
  diskIdInput.value = '';
  submitButton.textContent = 'Salvar';
  cancelButton.style.display = 'none';
};

// CREATE / UPDATE: Lidar com o envio do formulário
const handleSubmit = async (e) => {
  e.preventDefault(); // Impedir recarregamento da página

  const diskData = {
    title: document.getElementById('title').value,
    artist: document.getElementById('artist').value,
    year: document.getElementById('year').value,
    genre: document.getElementById('genre').value,
    format: document.getElementById('format').value,
    price: document.getElementById('price').value,
  };

  const id = diskIdInput.value;
  let response;

  try {
    if (id) {
      // Se tem ID, é UPDATE (PUT)
      response = await fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(diskData),
      });
    } else {
      // Se não tem ID, é CREATE (POST)
      response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(diskData),
      });
    }

    if (!response.ok) {
      throw new Error('Erro ao salvar o disco');
    }

    resetForm();
    fetchDisks(); // Recarregar a lista

  } catch (error) {
    console.error('Erro ao salvar:', error);
  }
};

// DELETE: Excluir um disco
const handleDelete = async (id) => {
  // Confirmação
  if (!confirm('Tem certeza que deseja excluir este disco?')) {
    return;
  }

  try {
    const response = await fetch(`${API_URL}/${id}`, {
      method: 'DELETE',
    });

    if (!response.ok) {
      throw new Error('Erro ao excluir o disco');
    }

    fetchDisks(); // Recarregar a lista

  } catch (error) {
    console.error('Erro ao excluir:', error);
  }
};

// --- Event Listeners ---

// 1. Carregar discos quando a página for carregada
document.addEventListener('DOMContentLoaded', fetchDisks);

// 2. Listener para envio do formulário (Create/Update)
form.addEventListener('submit', handleSubmit);

// 3. Listener para o botão Cancelar Edição
cancelButton.addEventListener('click', resetForm);

// 4. Listeners para os botões de Ação (Editar/Excluir) na tabela
//    Usamos "event delegation" para pegar cliques em botões que ainda não existem
diskList.addEventListener('click', (e) => {
  const target = e.target;
  const id = target.dataset.id;

  if (target.classList.contains('edit-btn')) {
    loadDiskForEdit(id);
  }

  if (target.classList.contains('delete-btn')) {
    handleDelete(id);
  }
});