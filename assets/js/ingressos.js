import { db } from "./storage.js";
import { uid, getQuery, fmtDateTimeLocal, maskCPF } from "./utils.js";

const form = document.getElementById("form-ingresso");
const selectSessao = document.getElementById("sessaoId");
const lista = document.getElementById("lista-ingressos");

function loadSessoes() {
  const sessoes = db.sessoes();
  const filmes = db.filmes();
  const salas = db.salas();

  selectSessao.innerHTML =
    `<option value="">Selecione</option>` +
    sessoes
      .map((s) => {
        const f = filmes.find((x) => x.id === s.filmeId);
        const a = salas.find((x) => x.id === s.salaId);
        const label = `${f?.titulo || "?"} • Sala ${
          a?.nome || "?"
        } • ${fmtDateTimeLocal(s.dataHora)} • R$ ${Number(s.preco).toFixed(2)}`;
        return `<option value="${s.id}">${label}</option>`;
      })
      .join("");

  // Se veio com ?sessaoId=...
  const pre = getQuery("sessaoId");
  if (pre) selectSessao.value = pre;
}

function render() {
  const ingressos = db.ingressos();
  const sessoes = db.sessoes();
  const filmes = db.filmes();
  const salas = db.salas();

  lista.innerHTML = ingressos.length
    ? ""
    : `<p class="small">Nenhuma venda realizada.</p>`;
  ingressos.forEach((i) => {
    const s = sessoes.find((x) => x.id === i.sessaoId);
    const f = filmes.find((x) => x.id === s?.filmeId);
    const a = salas.find((x) => x.id === s?.salaId);
    const el = document.createElement("div");
    el.className = "item";
    el.innerHTML = `
      <strong>${i.cliente}</strong> <span class="small">(${i.cpf})</span>
      <div class="small">${f?.titulo || "?"} • Sala ${
      a?.nome || "?"
    } • ${fmtDateTimeLocal(s?.dataHora)}</div>
      <div class="row">
        <span class="badge">Assento ${i.assento}</span>
        <span class="badge">${i.pagamento}</span>
      </div>
    `;
    lista.appendChild(el);
  });
}

form?.addEventListener("submit", (e) => {
  e.preventDefault();
  const sessaoId = selectSessao.value;
  const cliente = document.getElementById("cliente").value.trim();
  const cpfRaw = document.getElementById("cpf").value.trim();
  const assento = document.getElementById("assento").value.trim().toUpperCase();
  const pagamento = document.getElementById("pagamento").value;

  if (!sessaoId || !cliente || !cpfRaw || !assento || !pagamento) {
    alert("Preencha todos os campos.");
    return;
  }

  // evita duplicidade do mesmo assento por sessão
  const ocupado = db
    .ingressos()
    .some((i) => i.sessaoId === sessaoId && i.assento === assento);
  if (ocupado) return alert("Esse assento já foi vendido para esta sessão.");

  const ingresso = {
    id: uid("ing_"),
    sessaoId,
    cliente,
    cpf: maskCPF(cpfRaw),
    assento,
    pagamento,
  };
  db.upsertIngresso(ingresso);
  form.reset();
  render();
});

loadSessoes();
render();
