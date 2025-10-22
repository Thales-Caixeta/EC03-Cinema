import { uid, fmtDateTimeLocal } from "./utils.js";
import { db } from "./storage.js";

const form = document.getElementById("form-sessao");
const selectFilme = document.getElementById("filmeId");
const selectSala = document.getElementById("salaId");
const lista = document.getElementById("lista-sessoes");

function loadSelects() {
  const filmes = db.filmes();
  const salas = db.salas();
  selectFilme.innerHTML =
    `<option value="">Selecione</option>` +
    filmes.map((f) => `<option value="${f.id}">${f.titulo}</option>`).join("");
  selectSala.innerHTML =
    `<option value="">Selecione</option>` +
    salas.map((s) => `<option value="${s.id}">${s.nome}</option>`).join("");
}

function render() {
  const sessoes = db.sessoes();
  const filmes = db.filmes();
  const salas = db.salas();
  lista.innerHTML = sessoes.length
    ? ""
    : `<p class="small">Nenhuma sessão cadastrada.</p>`;

  sessoes.forEach((s) => {
    const filme = filmes.find((f) => f.id === s.filmeId);
    const sala = salas.find((a) => a.id === s.salaId);
    const el = document.createElement("div");
    el.className = "item";
    el.innerHTML = `
      <strong>${filme?.titulo || "Filme removido"}</strong>
      <div class="row small">
        <span class="badge">Sala: ${sala?.nome || "?"}</span>
        <span class="badge">${s.idioma}</span>
        <span class="badge">${s.formato}</span>
        <span class="badge">R$ ${Number(s.preco).toFixed(2)}</span>
      </div>
      <div class="small">Quando: ${fmtDateTimeLocal(s.dataHora)}</div>
    `;
    lista.appendChild(el);
  });
}

form?.addEventListener("submit", (e) => {
  e.preventDefault();
  const filmeId = selectFilme.value;
  const salaId = selectSala.value;
  const dataHora = document.getElementById("dataHora").value;
  const preco = Number(document.getElementById("preco").value);
  const idioma = document.getElementById("idioma").value;
  const formato = document.getElementById("formato").value;

  if (!filmeId || !salaId || !dataHora || !idioma || !formato || isNaN(preco)) {
    alert("Preencha todos os campos.");
    return;
  }

  const sessao = {
    id: uid("sess_"),
    filmeId,
    salaId,
    dataHora,
    preco,
    idioma,
    formato,
  };
  db.upsertSessao(sessao);
  form.reset();
  render();
});

loadSelects();
render();
