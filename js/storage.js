/**
 * storage.js - camada de persistência (localStorage), compartilhada
 * pelas duas páginas. Os dados permanecem salvos ao atualizar ou
 * fechar a página.
 */
const StudyStore = (function () {
  const CHAVE = "studyflow:itens";

  function listar() {
    try {
      const dados = JSON.parse(localStorage.getItem(CHAVE));
      return Array.isArray(dados) ? dados : [];
    } catch (erro) {
      return []; // JSON inválido ou storage indisponível
    }
  }

  function salvar(lista) {
    localStorage.setItem(CHAVE, JSON.stringify(lista));
  }

  function adicionar(item) {
    const lista = listar();
    lista.push(item);
    salvar(lista);
  }

  function remover(id) {
    salvar(listar().filter(function (item) { return item.id !== id; }));
  }

  function limpar() {
    localStorage.removeItem(CHAVE);
  }

  return { listar: listar, adicionar: adicionar, remover: remover, limpar: limpar };
})();
