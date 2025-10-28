const navEl = document.getElementById("navbar");
const path = location.pathname.split("/").pop();

const items = [
  { href: "index.html", label: "Home" },
  { href: "cadastro-filmes.html", label: "Cadastro de Filmes" },
  { href: "cadastro-salas.html", label: "Cadastro de Salas" },
  { href: "cadastro-sessoes.html", label: "Cadastro de Sessões" },
  { href: "venda-ingressos.html", label: "Venda de Ingressos" },
  { href: "sessoes.html", label: "Sessões Disponíveis" },
];

const isActive = (h) =>
  (path === "" && h === "index.html") || path === h ? "active" : "";

if (navEl) {
  navEl.innerHTML = `
  <nav class="navbar navbar-expand-lg navbar-dark cinema-nav">
    <div class="container-fluid justify-content-center">
      <a class="navbar-brand d-flex align-items-center gap-2 mx-3 fw-bold" href="index.html">
        <span class="d-inline-block rounded-circle" style="width:10px;height:10px;background:#f02d3a;"></span>
        EC03 • Cinema
      </a>

      <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#topnav">
        <span class="navbar-toggler-icon"></span>
      </button>

      <div class="collapse navbar-collapse justify-content-center" id="topnav">
        <ul class="navbar-nav nav-dividers text-center">
          ${items
            .map(
              (i) => `
            <li class="nav-item px-2">
              <a class="nav-link ${isActive(i.href)}" href="${i.href}">${
                i.label
              }</a>
            </li>`
            )
            .join("")}
        </ul>
      </div>
    </div>
  </nav>`;
}
