const CHAVE = 'restaurante_pratos';

export const pratosDAO = {
  listar: () => JSON.parse(localStorage.getItem(CHAVE) || '[]'),
  salvar: (prato) => {
    const lista = pratosDAO.listar();
    const novo = { ...prato, id: Date.now().toString(36) };
    lista.push(novo);
    localStorage.setItem(CHAVE, JSON.stringify(lista));
    return novo;
  },
  atualizar: (id, dados) => {
    const lista = pratosDAO.listar().map((p) =>
      p.id === id ? { ...dados, id } : p
    );
    localStorage.setItem(CHAVE, JSON.stringify(lista));
  },
  excluir: (id) => {
    const lista = pratosDAO.listar().filter((p) => p.id !== id);
    localStorage.setItem(CHAVE, JSON.stringify(lista));
  },
};