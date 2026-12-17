import { exigirAdmin } from "@/lib/admin-servidor";

// Aba "Contatos" do /admin: cliques em WhatsApp/Ligar e visualizações dos últimos 30 dias,
// só de anúncios reais (sem demonstração). Não há nome nem telefone de comprador: o site não guarda.
export const dynamic = "force-dynamic";

const DIAS = 30;
const PAGINA = 1000; // o Supabase devolve no máximo 1000 linhas por consulta
const MAX_PAGINAS = 50;

type Veiculo = { id: string; nome: string | null; ativo: boolean | null; status: string | null; lojas: { nome: string } | null };
type Linha = { id: number | string; tipo: string; criado_em: string; veiculos: Veiculo };

export async function GET() {
  const r = await exigirAdmin();
  if ("erro" in r) return r.erro;
  const desde = new Date(Date.now() - DIAS * 86_400_000).toISOString();

  const linhas: Linha[] = [];
  for (let p = 0; p < MAX_PAGINAS; p++) {
    const { data, error } = await r.admin
      .from("eventos_veiculo")
      .select("id, tipo, criado_em, veiculos!inner(id, nome, ativo, status, demonstracao, lojas(nome))")
      .eq("veiculos.demonstracao", false)
      .gte("criado_em", desde)
      .order("criado_em", { ascending: false })
      .order("id")
      .range(p * PAGINA, (p + 1) * PAGINA - 1);
    if (error) {
      console.error("contatos admin:", error.message);
      return Response.json({ erro: "Não foi possível carregar os contatos." }, { status: 500 });
    }
    linhas.push(...((data ?? []) as unknown as Linha[]));
    if (!data || data.length < PAGINA) break;
  }

  const carros = new Map<string, { id: string; nome: string; loja: string; no_ar: boolean; visualizacoes: number; whatsapp: number; ligacao: number }>();
  for (const { tipo, veiculos: v } of linhas) {
    const c = carros.get(v.id) ?? {
      id: v.id, nome: v.nome ?? "Veículo", loja: v.lojas?.nome ?? "Particular",
      no_ar: v.ativo !== false && v.status !== "vendido", visualizacoes: 0, whatsapp: 0, ligacao: 0,
    };
    if (tipo === "visualizacao") c.visualizacoes++;
    else if (tipo === "whatsapp") c.whatsapp++;
    else if (tipo === "ligacao") c.ligacao++;
    carros.set(v.id, c);
  }

  return Response.json({
    contatos: linhas.filter(l => l.tipo !== "visualizacao").slice(0, 200).map(l => ({
      id: l.id, tipo: l.tipo, quando: l.criado_em, veiculo_id: l.veiculos.id,
    })),
    carros: [...carros.values()].sort((a, b) =>
      (b.whatsapp + b.ligacao) - (a.whatsapp + a.ligacao) || b.visualizacoes - a.visualizacoes),
  });
}
