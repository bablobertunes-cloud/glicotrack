import { useState } from "react";
import { LIMITES_PADRAO } from "../utils/glicemia";

const KEY = "glicotrack_limites";

function carregar() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) ?? LIMITES_PADRAO;
  } catch {
    return LIMITES_PADRAO;
  }
}

export function useLimites() {
  const [limites, setLimites] = useState(carregar);

  function salvar(novos) {
    setLimites(novos);
    localStorage.setItem(KEY, JSON.stringify(novos));
  }

  return { limites, salvar };
}
