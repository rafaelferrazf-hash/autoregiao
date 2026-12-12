"use client";
import Link from "next/link";
import Logo from "@/components/Logo";
import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { ehAdmin } from "@/lib/admin";
import Icone from "@/components/Icone";
import CampoSenha from "@/components/CampoSenha";
import { useEmAppDaLoja } from "@/lib/appLoja";

export default function Login() {
  // Nos apps das lojas não há cadastro (Apple 3.1.1): a tela é só para entrar com uma conta que já existe.
  const emApp = useEmAppDaLoja();
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");
  const [carregando, setCarregando] = useState(false);
  const [sucesso, setSucesso] = useState(false);

  async function handleLogin() {
    if (!email || !senha) return setErro("Preencha e-mail e senha.");
    setErro("");
    setCarregando(true);
    try {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password: senha });
      setCarregando(false);
      if (error) {
        setErro(error.message.includes("Invalid login") ? "E-mail ou senha incorretos." : "Erro ao entrar. Tente novamente.");
      } else {
        setSucesso(true);
        // Volta para a página que pediu login (?next=/admin, por exemplo). Só aceita caminho interno.
        const next = new URLSearchParams(window.location.search).get("next");
        // Sem página pedida: o admin vai para /admin, os lojistas para o painel.
        const inicio = ehAdmin(data.user?.email) ? "/admin" : "/painel";
        const destino = next && next.startsWith("/") && !next.startsWith("//") ? next : inicio;
        setTimeout(() => { window.location.replace(destino); }, 1500); // replace: voltar do painel não reabre o login
      }
    } catch (e) {
      setCarregando(false);
      setErro("Erro inesperado. Tente novamente.");
    }
  }

  return (
    <main style={{ background: "#F7F6F3", minHeight: "100vh", display: "flex", flexDirection: "column" }}>

      <style>{`
        .login-grid { display: grid; grid-template-columns: 1fr 1fr; }
        .login-banner { display: flex !important; }
        @media (max-width: 768px) {
          .login-grid { grid-template-columns: 1fr !important; }
          .login-banner { display: none !important; }
          .login-form { padding: 24px 20px !important; }
        }
      `}</style>

      <nav style={{ background: "#fff", borderBottom: "1px solid #E8E6E1", height: 60, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 16px", flexShrink: 0 }}>
        <Link href="/" style={{ display: "flex", alignItems: "center", gap: 8, textDecoration: "none" }}>
          <Logo />
        </Link>
        <div style={{ fontSize: 13, color: "#7A7670", display: emApp ? "none" : "block" }}>
          Não tem conta? <Link href="/cadastro" style={{ color: "#FF6600", fontWeight: 600, textDecoration: "none" }}>Cadastre-se grátis</Link>
        </div>
      </nav>

      <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: "24px 16px" }}>
        <div className="login-grid" style={{ maxWidth: 900, width: "100%", background: "#fff", borderRadius: 16, overflow: "hidden", boxShadow: "0 4px 32px rgba(0,0,0,0.08)", border: "1px solid #E8E6E1" }}>

          {/* FORMULÁRIO */}
          <div className="login-form" style={{ padding: "40px 36px" }}>
            <h1 style={{ fontSize: 24, fontWeight: 800, color: "#1A1917", marginBottom: 6 }}>Bem-vindo de volta!</h1>
            <p style={{ fontSize: 14, color: "#7A7670", marginBottom: 24, lineHeight: 1.5 }}>Entre na sua conta para gerenciar seus anúncios.</p>

            <div style={{ display: emApp ? "none" : "flex", gap: 0, marginBottom: 24, background: "#F7F6F3", borderRadius: 8, padding: 4 }}>
              <button style={{ flex: 1, padding: "9px 0", borderRadius: 6, border: "none", background: "#fff", fontSize: 14, fontWeight: 600, color: "#1A1917", cursor: "pointer", boxShadow: "0 1px 4px rgba(0,0,0,0.08)" }}>Entrar</button>
              <Link href="/cadastro" style={{ flex: 1, padding: "9px 0", borderRadius: 6, background: "transparent", fontSize: 14, fontWeight: 500, color: "#7A7670", textDecoration: "none", textAlign: "center", display: "flex", alignItems: "center", justifyContent: "center" }}>Cadastrar</Link>
            </div>

            {sucesso && <div style={{ background: "#D1FAE5", border: "1.5px solid #6EE7B7", borderRadius: 8, padding: "12px 14px", marginBottom: 16, fontSize: 13, color: "#065F46" }}><Icone nome="ok" /> Pronto! Entrando na sua conta...</div>}
            {erro && <div style={{ background: "#FEE2E2", border: "1.5px solid #FCA5A5", borderRadius: 8, padding: "12px 14px", marginBottom: 16, fontSize: 13, color: "#991B1B" }}><Icone nome="atencao" /> {erro}</div>}

            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <div>
                <label style={{ display: "block", fontSize: 11, fontWeight: 600, color: "#7A7670", textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 6 }}>E-mail</label>
                <input type="email" placeholder="seu@email.com.br" value={email} onChange={e => setEmail(e.target.value)}
                  style={{ width: "100%", padding: "12px 14px", border: "1.5px solid #E8E6E1", borderRadius: 8, fontSize: 15, color: "#1A1917", background: "#F7F6F3", outline: "none", boxSizing: "border-box" }} />
              </div>
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                  <label style={{ fontSize: 11, fontWeight: 600, color: "#7A7670", textTransform: "uppercase", letterSpacing: 0.5 }}>Senha</label>
                  <Link href="/recuperar-senha" style={{ fontSize: 12, color: "#FF6600", textDecoration: "none", fontWeight: 500 }}>Esqueci minha senha</Link>
                </div>
                <CampoSenha placeholder="••••••••" value={senha} onChange={e => setSenha(e.target.value)} onKeyDown={e => e.key === "Enter" && handleLogin()}
                  style={{ width: "100%", padding: "12px 14px", border: "1.5px solid #E8E6E1", borderRadius: 8, fontSize: 15, color: "#1A1917", background: "#F7F6F3", outline: "none", boxSizing: "border-box" }} />
              </div>
              <button onClick={handleLogin} disabled={carregando}
                style={{ width: "100%", padding: "14px", background: carregando ? "#C44818" : "#FF6600", color: "#fff", border: "none", borderRadius: 9, fontSize: 16, fontWeight: 700, cursor: carregando ? "not-allowed" : "pointer", opacity: carregando ? 0.8 : 1 }}>
                {carregando ? "Entrando..." : "Entrar na minha conta"}
              </button>
            </div>

            <div style={{ textAlign: "center", fontSize: 13, color: "#7A7670", marginTop: 20, display: emApp ? "none" : "block" }}>
              Ainda não tem conta? <Link href="/cadastro" style={{ color: "#FF6600", fontWeight: 600, textDecoration: "none" }}>Cadastrar agora</Link>
            </div>
          </div>

          {/* BANNER — escondido no mobile */}
          <div className="login-banner" style={{ background: "#1A1917", padding: "48px 40px", flexDirection: "column", justifyContent: "center", position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", top: -60, right: -60, width: 280, height: 280, background: "radial-gradient(circle, rgba(255,102,0,0.2) 0%, transparent 70%)", pointerEvents: "none" }}></div>
            <div style={{ position: "relative", zIndex: 1 }}>
              <div style={{ marginBottom: 20, color: "#FF6600" }}><Icone nome="carro" tamanho={48} traco={1.5} /></div>
              <h2 style={{ fontSize: 24, fontWeight: 800, color: "#fff", lineHeight: 1.2, marginBottom: 16 }}>
                O carro certo,<br /><span style={{ color: "#FF6600" }}>perto de você.</span>
              </h2>
              <p style={{ fontSize: 14, color: "#7A7670", lineHeight: 1.65, marginBottom: 32 }}>Veículos de lojistas da sua região, com contato direto pelo WhatsApp.</p>
              {([["loja", "Lojas e revendas da sua região"], ["local", "Veículos perto de você"], ["whatsapp", "Contato direto com o lojista"]] as const).map(([icon, text]) => (
                <div key={text} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
                  <span style={{ color: "#FF6600", display: "flex" }}><Icone nome={icon} tamanho={18} /></span>
                  <span style={{ fontSize: 13, color: "rgba(255,255,255,0.7)" }}>{text}</span>
                </div>
              ))}
              <div style={{ marginTop: 32, paddingTop: 24, borderTop: "1px solid rgba(255,255,255,0.08)", display: emApp ? "none" : "block" }}>
                <Link href="/cadastro" style={{ display: "inline-block", padding: "10px 24px", border: "1.5px solid rgba(255,255,255,0.2)", borderRadius: 8, color: "#fff", fontSize: 13, fontWeight: 600, textDecoration: "none" }}>Criar conta grátis →</Link>
              </div>
            </div>
          </div>

        </div>
      </div>

      <div style={{ padding: "16px 24px", textAlign: "center", borderTop: "1px solid #E8E6E1" }}>
        <p style={{ fontSize: 12, color: "#7A7670" }}>© 2026 <span style={{ color: "#FF6600" }}>AutoRegião</span></p>
      </div>

    </main>
  );
}