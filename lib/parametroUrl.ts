"use client";
import { useCallback, useEffect, useEffectEvent, useSyncExternalStore } from "react";

// Guarda uma escolha da tela (aba do painel, etapa do formulário...) no endereço da página (?aba=anuncios).
// Assim cada troca vira um passo no histórico: o gesto de voltar do iPhone, o botão voltar do Android e o
// do navegador voltam para a aba anterior, em vez de sair da página (antes voltava direto para o início do site).

const EVENTO = "autoregiao:url";

function assinar(aviso: () => void) {
  window.addEventListener("popstate", aviso);
  window.addEventListener(EVENTO, aviso);
  return () => {
    window.removeEventListener("popstate", aviso);
    window.removeEventListener(EVENTO, aviso);
  };
}

/** Troca parâmetros do endereço sem recarregar. `null` apaga o parâmetro. `substituir` não cria passo novo no histórico. */
export function mudarParametros(valores: Record<string, string | null>, substituir = false) {
  const url = new URL(window.location.href);
  for (const [chave, valor] of Object.entries(valores)) {
    if (valor === null || valor === "") url.searchParams.delete(chave);
    else url.searchParams.set(chave, valor);
  }
  const destino = url.pathname + url.search + url.hash;
  if (destino === window.location.pathname + window.location.search + window.location.hash) return;
  if (substituir) window.history.replaceState(null, "", destino);
  else window.history.pushState(null, "", destino);
  window.dispatchEvent(new Event(EVENTO));
}

/** Valor de um parâmetro do endereço (ou o padrão), atualizado quando o endereço muda. */
export function useParametroUrl(chave: string, padrao: string): [string, (valor: string, substituir?: boolean) => void] {
  const valor = useSyncExternalStore(
    assinar,
    () => new URLSearchParams(window.location.search).get(chave) ?? padrao,
    () => padrao,
  );
  const mudar = useCallback((novo: string, substituir = false) => {
    mudarParametros({ [chave]: novo === padrao ? null : novo }, substituir);
  }, [chave, padrao]);
  return [valor, mudar];
}

/**
 * Janela por cima da página (foto ampliada, imagem aberta...): enquanto aberta, o gesto/botão de voltar
 * só fecha a janela, em vez de sair da página. Fechar pelo X tira o passo extra do histórico.
 */
export function useFecharAoVoltar(aberto: boolean, fechar: () => void) {
  const aoFechar = useEffectEvent(fechar);
  useEffect(() => {
    if (!aberto) return;
    window.history.pushState(window.history.state, "");
    let saiuPeloVoltar = false;
    const aoVoltar = () => { saiuPeloVoltar = true; aoFechar(); };
    window.addEventListener("popstate", aoVoltar);
    return () => {
      window.removeEventListener("popstate", aoVoltar);
      if (!saiuPeloVoltar) window.history.back();
    };
  }, [aberto]);
}
