const KEY = {
  FILMES: "filmes",
  SALAS: "salas",
  SESSOES: "sessoes",
  INGRESSOS: "ingressos",
};

function read(key) {
  try {
    return JSON.parse(localStorage.getItem(key) || "[]");
  } catch {
    return [];
  }
}
function write(key, arr) {
  localStorage.setItem(key, JSON.stringify(arr));
}

export const db = {
  filmes: () => read(KEY.FILMES),
  upsertFilme: (f) => {
    const arr = read(KEY.FILMES);
    arr.push(f);
    write(KEY.FILMES, arr);
  },

  salas: () => read(KEY.SALAS),
  upsertSala: (s) => {
    const arr = read(KEY.SALAS);
    arr.push(s);
    write(KEY.SALAS, arr);
  },

  sessoes: () => read(KEY.SESSOES),
  upsertSessao: (s) => {
    const arr = read(KEY.SESSOES);
    arr.push(s);
    write(KEY.SESSOES, arr);
  },

  ingressos: () => read(KEY.INGRESSOS),
  upsertIngresso: (i) => {
    const arr = read(KEY.INGRESSOS);
    arr.push(i);
    write(KEY.INGRESSOS, arr);
  },

  clear: () => {
    Object.values(KEY).forEach((k) => localStorage.removeItem(k));
  },
};

export { KEY };
