"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import Icone from "@/components/Icone";
import { linkDoVeiculo } from "@/lib/linkVeiculo";

// Aba "Contatos" do /admin: quem recebeu contato (carro e loja), quando e por onde (app/api/admin/contatos).
type Carro = { id: string; nome: string; loja: string; no_ar: boolean; visualizacoes: number; whatsapp: number; ligacao: number };
type Dados = { contatos: { id: number | string; tipo: string; quando: string; veiculo_id: string }[]; carros: Carro[] };

const cartao = { background: "#fff", border: "1.5px solid #E8E6E1", borderRadius: 12, padding: 18, marginBottom: 20 } as const;
const titulo = { fontSize: 14, fontWeight: 700, color: "#1A1917", marginBottom: 6 } as const;
const linha = { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, padding: "11px 0", borderTop: "1px solid #F0EEEA" } as const;
const cinza = { fontSize: 12, color: "#7A7670" } as const;

const dataHora = (iso: string) =>
  new Date(iso).toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo", day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" });
const plural = (v: number, um: string, varios: string) => `${v.toLocaleString("pt-BR")} ${v === 1 ? um : varios}`;

function NomeCarro({ carro }: { carro: Carro }) {
  const estilo = { fontSize: 13.5, fontWeight: 600, color: "#1A1917", overflowWrap: "anywhere" } as const;
  return (
    <div style={{ minWidth: 0 }}>
      {carro.no_ar ? <Link href={linkDoVeiculo(carro)} style={estilo}>{carro.nome}</Link> : <span style={estilo}>{carro.nome}</span>}
      <div style={cinza}>{carro.loja}{carro.no_ar ? "" : " · fora do ar"}</div>
    </div>
  );
}

export default function AdminContatos() {
  const [dados, setDados] = useState<Dados | null>(null);
  const [erro, setErro] = useState(false);

  useEffect(() => {
    let ativo = true;
    fetch("/api/admin/contatos")
      .then(r => (r.ok ? r.json() : Promise.reject()))
      .then(d => { if (ativo) setDados(d); })
      .catch(() => { if (ativo) setErro(true); });
    return () => { ativo = false; };
  }, []);

  if (erro) return <div style={{ ...cartao, fontSize: 13, color: "#991B1B" }}>Não foi possível carregar os contatos. Recarregue a página.</div>;
  if (!dados) return <div style={{ ...cartao, fontSize: 13, color: "#7A7670" }}>Carregando...</div>;
  const porId = new Map(dados.carros.map(c => [c.id, c]));

  return (
    <>
      <div style={cartao}>
        <div style={titulo}>Últimos contatos</div>
        {!dados.contatos.length && <div style={cinza}>Nenhum contato nos últimos 30 dias.</div>}
        {dados.contatos.map(c => {
          const carro = porId.get(c.veiculo_id);
          if (!carro) return null;
          return (
            <div key={c.id} style={linha}>
              <NomeCarro carro={carro} />
              <div style={{ textAlign: "right", flexShrink: 0 }}>
                <div style={{ fontSize: 12.5, fontWeight: 600, color: c.tipo === "whatsapp" ? "#15803D" : "#1A1917" }}>
                  {c.tipo === "whatsapp" ? <><Icone nome="whatsapp" /> WhatsApp</> : "Ligação"}
                </div>
                <div style={cinza}>{dataHora(c.quando)}</div>
              </div>
            </div>
          );
        })}
      </div>

      <div style={cartao}>
        <div style={titulo}>Carros mais procurados</div>
        {!dados.carros.length && <div style={cinza}>Nenhum anúncio aberto nos últimos 30 dias.</div>}
        {dados.carros.map(c => (
          <div key={c.id} style={linha}>
            <NomeCarro carro={c} />
            <div style={{ textAlign: "right", flexShrink: 0 }}>
              <div style={{ fontSize: 12.5, fontWeight: 600, color: c.whatsapp + c.ligacao ? "#FF6600" : "#7A7670" }}>{plural(c.whatsapp + c.ligacao, "contato", "contatos")}</div>
              <div style={cinza}>{plural(c.visualizacoes, "visualização", "visualizações")}</div>
            </div>
          </div>
        ))}
      </div>

      <div style={cinza}>Contato = toque em WhatsApp ou Ligar no site ou no app. O site não guarda quem é o comprador. Carros de demonstração e excluídos não entram na conta.</div>
    </>
  );
}
