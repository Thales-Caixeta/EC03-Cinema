import { uid } from "./utils.js";
import { db } from "./storage.js";

const form = document.getElementById("form-filme");
const lista = document.getElementById("lista-filmes");

function render() {
  const filmes = db.filmes();
  lista.innerHTML = filmes.length
    ? ""
    : `<p class="small">Nenhum filme cadastrado ainda.</p>`;
  filmes.forEach((f) => {
    const el = document.createElement("div");
    el.className = "item";
    el.innerHTML = `
      <strong>${f.titulo}</strong>
      <div class="small">${f.genero} • ${f.classificacao} • ${f.duracao} min • Estreia: ${f.estreia}</div>
      <div class="small">${f.descricao}</div>
    `;
    lista.appendChild(el);
  });
}

form?.addEventListener("submit", (e) => {
  e.preventDefault();
  const titulo = document.getElementById("titulo").value.trim();
  const descricao = document.getElementById("descricao").value.trim();
  const genero = document.getElementById("genero").value;
  const classificacao = document.getElementById("classificacao").value;
  const duracao = Number(document.getElementById("duracao").value);
  const estreia = document.getElementById("estreia").value;

  if (
    !titulo ||
    !descricao ||
    !genero ||
    !classificacao ||
    !duracao ||
    !estreia
  ) {
    alert("Preencha todos os campos.");
    return;
  }
  const filme = {
    id: uid("filme_"),
    titulo,
    descricao,
    genero,
    classificacao,
    duracao,
    estreia,
  };
  db.upsertFilme(filme);
  form.reset();
  render();
});

render();
