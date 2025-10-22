export function uid(prefix = "") {
  return (
    prefix +
    Math.random().toString(36).slice(2, 9) +
    Date.now().toString(36).slice(-4)
  );
}

export function fmtDateTimeLocal(value) {
  if (!value) return "";
  const d = new Date(value);
  return d.toLocaleString("pt-BR");
}

export function getQuery(key) {
  const params = new URLSearchParams(location.search);
  return params.get(key);
}

export function maskCPF(cpf) {
  return cpf
    .replace(/\D/g, "")
    .replace(/(\d{3})(\d)/, "$1.$2")
    .replace(/(\d{3})(\d)/, "$1.$2")
    .replace(/(\d{3})(\d{1,2})$/, "$1-$2");
}
