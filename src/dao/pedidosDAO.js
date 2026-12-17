const CHAVE = 'restaurante_pedidos';

export const pedidosDAO = {
  listar: () => JSON.parse(localStorage.getItem(CHAVE) || '[]'),
  salvar: (pedido) => {
    const lista = pedidosDAO.listar();
    const novo = { ...pedido, id: Date.now().toString(36) };
    lista.push(novo);
    localStorage.setItem(CHAVE, JSON.stringify(lista));
    return novo;
  },
  atualizar: (id, dados) => {
    const lista = pedidosDAO.listar().map((p) =>
      p.id === id ? { ...dados, id } : p
    );
    localStorage.setItem(CHAVE, JSON.stringify(lista));
  },
  excluir: (id) => {
    const lista = pedidosDAO.listar().filter((p) => p.id !== id);
    localStorage.setItem(CHAVE, JSON.stringify(lista));
  },
};