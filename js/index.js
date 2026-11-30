/**
 * index.js - página inicial: resumo dos dados salvos no localStorage.
 */
document.addEventListener("DOMContentLoaded", function () {
  const itens = StudyStore.listar();

  function contar(prioridade) {
    return itens.filter(function (i) { return i.prioridade === prioridade; }).length;
  }

  document.getElementById("total-itens").textContent = itens.length;
  document.getElementById("total-alta").textContent = contar("Alta");
  document.getElementById("total-media").textContent = contar("Média");
  document.getElementById("total-baixa").textContent = contar("Baixa");

  const aviso = document.getElementById("aviso-vazio");
  const lista = document.getElementById("lista-recentes");

  if (itens.length === 0) {
    aviso.classList.remove("d-none");
    return;
  }

  // Últimos 3 itens cadastrados (mais recente primeiro)
  itens.slice(-3).reverse().forEach(function (item) {
    const li = document.createElement("li");
    li.className = "list-group-item d-flex justify-content-between align-items-center";
    const texto = document.createElement("span");
    texto.textContent = item.assunto + " (" + item.categoria + ")";
    const badge = document.createElement("span");
    badge.className = "badge text-bg-secondary";
    badge.textContent = item.prioridade;
    li.appendChild(texto);
    li.appendChild(badge);
    lista.appendChild(li);
  });
});
