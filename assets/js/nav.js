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

if (navEl) {
  navEl.innerHTML = `
    <nav class="nav">
      <div class="wrap">
        <a href="index.html" class="brand">
          <span class="dot"></span> <span>EC03 • Cinema</span>
        </a>
        <div class="links">
          ${items
            .map((i) => {
              const active =
                (path === "" && i.href === "index.html") || path === i.href
                  ? "active"
                  : "";
              return `<a href="${i.href}" class="${active}">${i.label}</a>`;
            })
            .join("")}
        </div>
      </div>
    </nav>
  `;
}
