// Aplica classes/comportamentos Bootstrap sem mexer na tua lógica
document.addEventListener("DOMContentLoaded", () => {
  // containers
  document
    .querySelectorAll("main.container")
    .forEach((el) => el.classList.add("pt-3"));

  // cards
  document
    .querySelectorAll(".card")
    .forEach((el) => el.classList.add("shadow"));

  // forms
  document
    .querySelectorAll("form")
    .forEach((form) => form.classList.add("row", "g-3"));
  document
    .querySelectorAll("form label")
    .forEach((lbl) => lbl.classList.add("col-12", "col-md-6"));
  document
    .querySelectorAll("input, select, textarea")
    .forEach((inp) => inp.classList.add("form-control"));
  document.querySelectorAll("button.btn").forEach((btn) => {
    if (![...btn.classList].some((c) => c.startsWith("btn-")))
      btn.classList.add("btn-primary");
    btn.classList.add("btn");
  });

  // listas
  document
    .querySelectorAll(".list .item")
    .forEach((it) => it.classList.add("p-3"));
});
