import { supabase } from "./supabase";

export async function inserirMedicao(dados) {
  const { data: { user } } = await supabase.auth.getUser();
  return supabase.from("medicoes").insert({ ...dados, user_id: user.id });
}

export async function listarMedicoes({ limite = 50, pagina = 0 } = {}) {
  return supabase
    .from("medicoes")
    .select("*")
    .order("medido_em", { ascending: false })
    .range(pagina * limite, pagina * limite + limite - 1);
}

export async function deletarMedicao(id) {
  return supabase.from("medicoes").delete().eq("id", id);
}
