import { uid } from "./utils.js";
import { db } from "./storage.js";

const form = document.getElementById("form-sala");
const lista = document.getElementById("lista-salas");

function render() {
  const salas = db.salas();
  lista.innerHTML = salas.length
    ? ""
    : `<p class="small">Nenhuma sala cadastrada ainda.</p>`;
  salas.forEach((s) => {
    const el = document.createElement("div");
    el.className = "item";
    el.innerHTML = `
      <strong>${s.nome}</strong>
      <div class="small">Capacidade: ${s.capacidade} • Tipo: ${s.tipo}</div>
    `;
    lista.appendChild(el);
  });
}

form?.addEventListener("submit", (e) => {
  e.preventDefault();
  const nome = document.getElementById("nomeSala").value.trim();
  const capacidade = Number(document.getElementById("capacidade").value);
  const tipo = document.getElementById("tipoSala").value;

  if (!nome || !capacidade || !tipo) {
    alert("Preencha todos os campos.");
    return;
  }

  // bloqueia duplicidade de nome de sala
  const exists = db
    .salas()
    .some((s) => s.nome.toLowerCase() === nome.toLowerCase());
  if (exists) return alert("Já existe uma sala com esse nome.");

  const sala = { id: uid("sala_"), nome, capacidade, tipo };
  db.upsertSala(sala);
  form.reset();
  render();
});

render();
