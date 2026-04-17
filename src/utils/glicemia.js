export const LIMITES_PADRAO = { hipo: 70, hiper: 180 };

export function classificar(valor, limites = LIMITES_PADRAO) {
  if (valor < limites.hipo) return { label: "Hipoglicemia", color: "red" };
  if (valor <= 99) return { label: "Normal", color: "green" };
  if (valor <= 125) return { label: "Atenção", color: "yellow" };
  if (valor <= limites.hiper) return { label: "Elevada", color: "orange" };
  return { label: "Hiperglicemia", color: "red" };
}

export function formatarData(iso) {
  return new Date(iso).toLocaleString("pt-BR", {
    day: "2-digit", month: "2-digit", year: "numeric",
    hour: "2-digit", minute: "2-digit",
  });
}

export function formatarDia(iso) {
  return new Date(iso).toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit" });
}
