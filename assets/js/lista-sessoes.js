import { db } from "./storage.js";
import { fmtDateTimeLocal } from "./utils.js";

const container = document.getElementById("sessoes-disponiveis");

function render() {
  const sessoes = db.sessoes();
  const filmes = db.filmes();
  const salas = db.salas();

  if (!sessoes.length) {
    container.innerHTML = `<p class="small">Nenhuma sessão disponível.</p>`;
    return;
  }

  container.innerHTML = "";
  sessoes.forEach((s) => {
    const filme = filmes.find((f) => f.id === s.filmeId);
    const sala = salas.find((a) => a.id === s.salaId);

    const el = document.createElement("div");
    el.className = "item";
    el.innerHTML = `
      <strong>${filme?.titulo || "Filme removido"}</strong>
      <div class="small">Sala: ${sala?.nome || "?"} • ${fmtDateTimeLocal(
      s.dataHora
    )} • R$ ${Number(s.preco).toFixed(2)}</div>
      <div class="row">
        <span class="badge">${s.idioma}</span>
        <span class="badge">${s.formato}</span>
        <a class="btn" href="venda-ingressos.html?sessaoId=${s.id}">Comprar</a>
      </div>
    `;
    container.appendChild(el);
  });
}

render();
