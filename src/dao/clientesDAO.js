const CHAVE = 'restaurante_clientes';

export const clientesDAO = {
  listar: () => JSON.parse(localStorage.getItem(CHAVE) || '[]'),
  salvar: (cliente) => {
    const lista = clientesDAO.listar();
    const novo = { ...cliente, id: Date.now().toString(36) };
    lista.push(novo);
    localStorage.setItem(CHAVE, JSON.stringify(lista));
    return novo;
  },
  atualizar: (id, dados) => {
    const lista = clientesDAO.listar().map((c) =>
      c.id === id ? { ...dados, id } : c
    );
    localStorage.setItem(CHAVE, JSON.stringify(lista));
  },
  excluir: (id) => {
    const lista = clientesDAO.listar().filter((c) => c.id !== id);
    localStorage.setItem(CHAVE, JSON.stringify(lista));
  },
};