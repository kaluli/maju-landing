import { getSupabase, isSupabaseConfigured } from "@/lib/supabase";
import { Obra, ObraInput } from "@/lib/obras";

export async function listObras(): Promise<Obra[]> {
  if (!isSupabaseConfigured()) return [];
  const { data, error } = await getSupabase()
    .from("obras")
    .select("*")
    .order("orden", { ascending: true })
    .order("created_at", { ascending: false });
  if (error) throw new Error(error.message);
  return (data ?? []) as Obra[];
}

export async function createObra(input: ObraInput): Promise<Obra> {
  const { data, error } = await getSupabase()
    .from("obras")
    .insert(input)
    .select()
    .single();
  if (error) throw new Error(error.message);
  return data as Obra;
}

export async function updateObra(id: string, input: ObraInput): Promise<Obra> {
  const { data, error } = await getSupabase()
    .from("obras")
    .update(input)
    .eq("id", id)
    .select()
    .single();
  if (error) throw new Error(error.message);
  return data as Obra;
}

export async function deleteObra(id: string): Promise<void> {
  const { error } = await getSupabase().from("obras").delete().eq("id", id);
  if (error) throw new Error(error.message);
}
