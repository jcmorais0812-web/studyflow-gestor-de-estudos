/**
 * cadastro.js - página de cadastro: formulário + tabela dinâmica.
 * Manipulação do DOM e eventos com JavaScript puro (sem bibliotecas).
 */
document.addEventListener("DOMContentLoaded", function () {
  const formulario = document.getElementById("form-cadastro");
  const corpoTabela = document.getElementById("corpo-tabela");
  const areaAlertas = document.getElementById("area-alertas");
  const btnLimpar = document.getElementById("btn-limpar");
  const contador = document.getElementById("contador-itens");

  const CLASSE_PRIORIDADE = { Alta: "danger", "Média": "warning", Baixa: "success" };

  function mostrarAlerta(tipo, mensagem) {
    const alerta = document.createElement("div");
    alerta.className = "alert alert-" + tipo + " alert-dismissible fade show";
    alerta.setAttribute("role", "alert");
    alerta.textContent = mensagem;

    const fechar = document.createElement("button");
    fechar.type = "button";
    fechar.className = "btn-close";
    fechar.setAttribute("data-bs-dismiss", "alert");
    fechar.setAttribute("aria-label", "Fechar");
    alerta.appendChild(fechar);

    areaAlertas.replaceChildren(alerta);
    setTimeout(function () { alerta.remove(); }, 4000);
  }

  function criarCelula(texto) {
    const td = document.createElement("td");
    td.textContent = texto; // textContent evita injeção de HTML
    return td;
  }

  function criarLinha(item) {
    const tr = document.createElement("tr");
    tr.appendChild(criarCelula(item.assunto));
    tr.appendChild(criarCelula(item.categoria));

    const tdPrioridade = document.createElement("td");
    const badge = document.createElement("span");
    badge.className = "badge text-bg-" + (CLASSE_PRIORIDADE[item.prioridade] || "secondary");
    badge.textContent = item.prioridade;
    tdPrioridade.appendChild(badge);
    tr.appendChild(tdPrioridade);

    const tdAcao = document.createElement("td");
    tdAcao.className = "text-end";
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn btn-outline-danger btn-sm";
    btn.textContent = "Excluir";
    btn.setAttribute("data-id", item.id);
    tdAcao.appendChild(btn);
    tr.appendChild(tdAcao);
    return tr;
  }

  function renderizar() {
    const itens = StudyStore.listar();
    corpoTabela.replaceChildren();

    if (itens.length === 0) {
      const tr = document.createElement("tr");
      const td = criarCelula("Nenhum item cadastrado ainda.");
      td.colSpan = 4;
      td.className = "text-center text-muted py-4";
      tr.appendChild(td);
      corpoTabela.appendChild(tr);
    } else {
      itens.forEach(function (item) { corpoTabela.appendChild(criarLinha(item)); });
    }
    contador.textContent = itens.length;
    btnLimpar.disabled = itens.length === 0;
  }

  // Evento: envio do formulário (adicionar item)
  formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();
    const assunto = formulario.elements["assunto"].value.trim();
    formulario.elements["assunto"].value = assunto;

    if (!formulario.checkValidity() || assunto === "") {
      formulario.classList.add("was-validated");
      return;
    }

    StudyStore.adicionar({
      id: Date.now(),
      assunto: assunto,
      categoria: formulario.elements["categoria"].value,
      prioridade: formulario.elements["prioridade"].value
    });

    formulario.reset();
    formulario.classList.remove("was-validated");
    renderizar();
    mostrarAlerta("success", "Item cadastrado com sucesso!");
  });

  // Evento: clique em "Excluir" (delegação de eventos no tbody)
  corpoTabela.addEventListener("click", function (evento) {
    const botao = evento.target.closest("button[data-id]");
    if (!botao) { return; }
    StudyStore.remover(Number(botao.getAttribute("data-id")));
    renderizar();
    mostrarAlerta("warning", "Item excluído.");
  });

  // Evento: limpar todos os itens
  btnLimpar.addEventListener("click", function () {
    if (window.confirm("Deseja excluir TODOS os itens cadastrados?")) {
      StudyStore.limpar();
      renderizar();
      mostrarAlerta("info", "Todos os itens foram removidos.");
    }
  });

  renderizar();
});
