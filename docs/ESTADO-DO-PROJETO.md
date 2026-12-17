# AutoRegião — estado do projeto

Leia isto no começo de cada conversa. Atualize ao terminar uma etapa (seção "Histórico" e "Pendências").
Última atualização: 17/12/2026.

## O que é
Classificados de veículos (carros, motos, utilitários) de lojas e particulares de uma região.
Dono: **Rafael Ferraz** (Teixeira de Freitas/BA). Site: **https://www.autoregiao.com.br**.
O site está no ar e público, mas **o lançamento oficial para clientes só acontece quando tudo
estiver funcionando perfeitamente** (inclusive pagamentos reais e app na Google Play).

## Como trabalhar com o Rafael
- Ele não é programador: explicar em português simples, passo a passo, com o nome exato dos
  botões. Ele manda prints; pedir para **cobrir chaves, senhas, códigos e QR codes**.
- Fluxo: auditar → propor → ele aprova → executar. Correções pequenas e óbvias podem ser feitas direto.
- **Nunca** pedir nem aceitar chaves/senhas no chat; ele cola chaves direto na Vercel / `.env.local`.
- Eu não digito senhas nem dados de cartão em sites de terceiros.
- **Uma conversa trabalhando no código por vez** (conversas paralelas podem se atrapalhar).
- Antes de publicar: `npx tsc --noEmit`, `npm run build`, testar no navegador (preview
  `autoregiao-prod-local` em `.claude/launch.json`, porta 3000, `npm run start` após o build).
- Publicar = `git push` na `master` → Vercel publica sozinha em ~1–2 min.
- SQL: eu escrevo em `supabase/faseN-*.sql`; **o Rafael roda no SQL Editor do Supabase**.
  Se o código novo depende de coluna nova, **não publicar antes de ele rodar o SQL**.
- Commits: mensagem via `git commit -F -` com heredoc; terminar com a linha Co-Authored-By.
- Next.js 16 (ver `AGENTS.md`): `proxy.ts` no lugar de middleware, `params` é Promise,
  `useSearchParams` exige Suspense, regras de lint do React (sem setState síncrono em efeito).

## Contas e serviços (sem segredos aqui)
| Serviço | Uso | Conta |
|---|---|---|
| Vercel (Hobby) | hospedagem, cron diário 12:00 UTC (`/api/keepalive`), variáveis | rafaelferrazf@hotmail.com (GitHub `rafaelferrazf-hash/autoregiao`) |
| Supabase | banco, login, fotos (Storage) | — |
| Registro.br | domínio autoregiao.com.br (DNS avançado, servidores a.sec.dns.br / c.sec.dns.br) | — |
| Resend (região SP) | envio de e-mails (Auth do Supabase via SMTP + alertas do site) | rafaelferrazf05@gmail.com |
| ImprovMX | recebe *@autoregiao.com.br → rafaelferrazf05@gmail.com (pega-tudo) | rafaelferrazf05@gmail.com |
| Gmail | responde como contato@ ("Enviar e-mail como", SMTP Resend) | rafaelferrazf05@gmail.com |
| Mercado Pago | Checkout Pro dos planos — **PRODUÇÃO na Vercel desde 07/10/2026** (setor "Outros"; webhook de produção em /api/pagamentos/webhook, evento Pagamentos). O `.env.local` continua com a chave de TESTE (vendedor de teste: só paga comprador de teste) | rafaelferrazf@hotmail.com |
| WhatsApp Business | atendimento AutoRegião: (73) 99820-9698, nome de usuário **@autoregiao** reservado (19/10/2026), categorias Serviço automotivo + Site, saudação/ausência/respostas rápidas (loja, fotos, planos, site, cadastro) e listas configuradas. Imagens de perfil em `docs/marca-whatsapp/`; textos das respostas rápidas em `docs/marca-whatsapp/RESPOSTAS-RAPIDAS.md` (20/11, preços 149/219/329) | — |
| Google Search Console | propriedade de domínio verificada por TXT; sitemap enviado | rafaelferrazf05@gmail.com |
| Facebook + Instagram | Página nova "AutoRegião" (criada em 04/11/2026; categorias Compras e varejo, Site, Serviço automotivo; WhatsApp conectado) + Instagram profissional **@autoregiaooficial** ligado à página. Uso: posts e impulsionamento. Página antiga da revenda NÃO é usada. Capa e 12 posts publicados em 04/11/2026 (artes e legendas em `docs/redes-sociais/posts-iniciais/` e `lote-2/`; Stories e capas dos Destaques em `lote-2/`) | conta pessoal do Rafael no Facebook |
- **Admin único do site:** rafaelferrazf05@gmail.com (`NEXT_PUBLIC_ADMIN_EMAILS`). Conta de admin é só admin.
- **Lojista de teste:** rafaelferrazf@hotmail.com → loja "Auto Paulista" (**Premium até 16/05/2027** desde 16/11/2026 — fase33; renovar rodando o SQL de novo), 22 anúncios (todos demonstração). Sem aviso de CNPJ (`LOJAS_SEM_AVISO_CNPJ` em `lib/cnpj.ts`).
- 2FA ligado em: Gmail, Registro.br, Vercel, Hotmail, GitHub, Mercado Pago (08/10: chaves de acesso, celular, e-mail,
  reconhecimento facial, QR code) e Supabase (08/10: 2 autenticadores — Google Authenticator + app Senhas do iPhone;
  o Supabase NÃO recupera conta sem autenticador).
- Variáveis (Vercel + `.env.local`): `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`,
  `SUPABASE_SERVICE_KEY`, `NEXT_PUBLIC_ADMIN_EMAILS`, `MP_ACCESS_TOKEN`, `MP_WEBHOOK_SECRET`, `RESEND_API_KEY`.

## Mapa do código (principal)
- `lib/`: `supabase*.ts` (clientes), `busca.ts` (filtros, `aplicarFiltros`, `descreverFiltros`),
  `planos.ts`, `mercadopago.ts`, `alertas.ts`, `email.ts`, `fipe.ts` (API Parallelum v2 + cache),
  `nomesVeiculo.ts` (limpeza de nomes FIPE, `slug`), `vitrines.ts` (páginas /carros...),
  `favoritos.ts` (localStorage), `formatar.ts` (`lerPreco` descarta centavos), `dados/*`.
- `components/`: `CartaoVeiculo` (card único + selo FIPE), `BotaoFavorito`, `CriarAlerta`,
  `SeletorFipe` (cadastro do anúncio), `PaginaVitrine`, `Rodape`, `AppInstalavel` (PWA), `BotoesConta`.
- Páginas: `/`, `/veiculos` (busca), `/veiculo/[id]` (servidor + `VeiculoCliente`), `/carros|motos|utilitarios/[[...filtro]]`,
  `/loja/[id]`, `/favoritos`, `/alerta`, `/anunciar`, `/painel` (+ `/novo-anuncio`, `/planos`), `/admin`,
  `/login`, `/cadastro`, `/recuperar-senha`, `/redefinir-senha`, `/pagamento/retorno`, `/termos`, `/privacidade`, `/offline`.
- SQL já rodado: `rls-fase0`, `fase1-seguranca`, `fase2`, `fase3`, `fase3-fotos`, `fase4a`, `fase4b`,
  `fase5-alertas`, `fase6-fipe`, `fase7-filtros`, `fase8-logo-loja`, `fase9-excluir-conta`, `fase10-push`, `fase11-capa-loja`, `fase12-carroceria`, `fase13-demonstracao`, `fase14-demonstracao-privada`, `fase15-planos-agendados-vendido`, `fase16-situacao-veiculo`, `fase17-prioridade-premium`, `fase18-lojas-teste` (30 lojas fictícias, 450 anúncios demo; APAGADOS em 17/12 pela fase35), `fase19`+`fase20` (lista `acesso_demonstracao`: e-mails que veem os anúncios demo; mibososantos@gmail.com liberado), `fase21-relatorio-selo` (selo `lojas.verificada` + `relatorios_mensais` + `dados_relatorio_mensal`), `fase22-banners` (banners pagos), `fase23-planos-novos` (limites 15/40/ilimitado), `fase24-particular` (pessoa física: liberações, avulso, expira_em), `fase25-visitas` (contador anônimo de páginas → aba "Visitas" do /admin). **`fase26-pre-lancamento`** (60 dias contam do lançamento 03/11 para quem se cadastra antes; `public.data_lancamento()` + `lib/lancamento.ts`). `fase27-precos-premium-80` (Premium com limite 80; rodada e publicada em 16/10). `fase28-anuncio-flutuante` (anúncio pago flutuante, rodada em 16/10). `fase29-divulgar` (tabela `posts_divulgacao`, limite semanal dos posts com frase; rodada em 29/10). `fase30-60-dias-do-cadastro` (rodada em 30/10: 60 dias grátis contam SEMPRE do cadastro; substitui a regra da fase26). `fase31-tudo-so-auto-paulista` (rodada em 16/11: Civic e Onix da Auto Paulista viraram demonstração; os 472 anúncios só para Auto Paulista, Gmail de admin e revisao@; mibososantos retirado da lista; site público sem carros até as lojas reais cadastrarem). `fase32-cnpj-loja` (rodada em 16/11: LOJA SÓ COM CNPJ — `lojas.cnpj` único, `razao_social`, `cnpj_situacao`; o cadastro recusa lojista sem CNPJ válido ou repetido; quem não tem CNPJ anuncia como particular. Consulta na Receita via BrasilAPI em `lib/cnpj.ts` (precisa de User-Agent; CNPJ não encontrado NÃO bloqueia; situação diferente de ATIVA bloqueia); `/api/cnpj/verificar` no cadastro, `/api/conta/cnpj` no Perfil da Loja (lojas antigas informam uma vez; trocar só pelo Rafael); CNPJ no /admin → Lojas). `fase34-repasse` (Repasse entre lojistas: tabela `repasses`, `site_config.repasse_liberado`, `pode_ver_repasse()`). `fase35-apagar-lojas-ficticias` (rodada em 17/12: apagou as 30 lojas e os 450 carros da fase18). Modelos de e-mail do Auth: `supabase/emails/`.

## Regras de negócio importantes
- Planos (`lib/planos.ts`; **26/10/2026: +R$50 em cada → 149/219/329** a pedido do Rafael; limites da fase27): básico R$149/15 anúncios,
  profissional R$219/40 + destaque + logo no card ("mais popular"), premium R$329/**80** (acima de 80: sob consulta; Rafael
  NÃO quis preço de fundador) + primeiro na busca + vitrine + borda + selo "Loja Premium"; trial = Profissional (40);
  períodos 1/3(-5%)/6(-10%) meses; 60 dias grátis; 3 dias de carência.
- **Oferta (30/10/2026, decisão do Rafael): toda loja nova ganha 60 dias grátis contados do CADASTRO, sem prazo para entrar**
  (fase30 + `lib/lancamento.ts`). O folder impresso ainda cita "até 30/11 / contam a partir de 03/11" — não conflita, pois o
  contato com lojistas começa em 09/11. Durante os 60 dias: limite do Profissional (40 anúncios no ar) + destaque.
- Pessoa física (fase24, 14/10/2026): 1 anúncio grátis por CPF e por WhatsApp (HMAC em `lib/cpf.ts`, nunca o número),
  60 dias sem renovação; depois anúncio avulso R$19,90/30d ou R$29,90/60d (Mercado Pago, `pagamentos.plano` avulso30/60,
  sem loja) → `liberacoes_particular`; cada anúncio gasta 1 liberação (gatilho), `veiculos.expira_em`, cron tira do ar;
  particular com prioridade -1 (depois das lojas); alerta ao admin se CPF/WhatsApp repetir em outra conta.
  Tela `components/PortaoParticular` no novo anúncio (sem convite para planos de loja — pedido do Rafael).
- Triggers no banco: loja criada no cadastro, vínculo anúncio→loja, regras/limites do anúncio,
  destaque pelo plano, **valor da FIPE só gravado pelo servidor** (`proteger_valor_fipe`), `abaixo_fipe` calculada.
- FIPE: selo "Abaixo da FIPE" **só quando o preço é menor**; acima da FIPE nunca aparece ao comprador
  (o lojista vê no painel). Cadastro do anúncio usa a FIPE como base (com opção manual).
- Alertas: confirmação por e-mail (botão na página, por causa do pré-clique do Outlook), 1 e-mail/dia no cron.
- Pagamentos: webhook MP + reconciliação diária; assinatura do webhook só gera alerta no log.
- (06/10) Plano MENOR pago com o atual em dia (ex.: Básico no período grátis) começa quando o atual termina
  (`lojas.plano_proximo/_em`, virado pelo cron); maior vale na hora; dias sempre somados. Troca de plano com
  mais anúncios ativos que o limite pausa TODOS e o lojista reativa até o limite (os demais: vendido/excluir).
  "Marcar como vendido" (`status = 'vendido'`, `vendido_em`): sai do ar, não conta no limite.
  (26/11) **"Desfazer venda"** (clique por engano): lojista até 7 dias (`lib/desfazerVenda.ts`), admin sempre;
  rota `/api/veiculos/desfazer-venda` (service_role, o trigger da fase15 barra o lojista direto); volta PAUSADO
  (reativar confere o limite). Relatórios mensais já gravados NÃO mudam (decisão do Rafael).
- Fotos (06/10): reduzidas no aparelho antes do envio (2048 px, JPEG 88%) + versão do card "-card.jpg" (800 px, 85%)
  usada nos cards (`components/FotoCard`, volta para a grande se não existir). Painel com aba "Vendidos".
  Limites grátis: Supabase 1 GB fotos / 5 GB tráfego por mês / 500 MB banco (olhar em Usage 1x por mês);
  Vercel Hobby NÃO permite uso comercial → passar para Pro (US$20/mês) no lançamento. Limpeza de fotos de
  vendidos (90 dias): só quando o Storage passar de ~50%.

## Histórico (resumo)
- Fases 0–4: segurança/RLS, dados reais, busca/filtros, painel, admin, planos e pagamento (teste).
- Domínio, e-mail próprio (Resend + ImprovMX + Gmail como contato@), modelos de e-mail em português.
- Fonte Plus Jakarta Sans; página 404; alertas por e-mail.
- Auditoria do concorrente CarroSP → favoritos, veículos parecidos, itens de confiança, FIPE, SEO
  (anúncio renderizado no servidor, JSON-LD, vitrines, sitemap/robots), filtros FIPE e loja/particular.
- Logo/foto da loja no Perfil da Loja (`lojas.logo_url`, só aceita imagem do nosso Storage; reduzida no aparelho
  por `lib/imagem.ts`) e mapinha do Google + "Como chegar" (Google Maps/Waze) em `components/MapaLoja` — 02/10/2026.
  Vídeo nos anúncios: adiado pelo Rafael.
- 06/10/2026: ícones da marca no lugar dos emojis (`components/Icone`, Tabler; aprovado pelo Rafael pela prévia).
  Foto de capa da loja (`lojas.capa_url`) grande no topo de /loja/[id] + botão "Ver revenda" no anúncio
  (também no celular). Favicon (`app/favicon.ico`; não declarar `icons` no metadata).
- 06/10/2026 (CarroSP, página do anúncio): galeria em faixa larga, preço no topo do cartão da direita,
  caminho clicável (`lib/caminhoVeiculo.ts`, + BreadcrumbList), "ver todas as opções do mesmo modelo".
  Tipo de carroceria (`veiculos.carroceria`, `lib/carroceria.ts` com palpite pelo nome da FIPE; obrigatório no
  cadastro de carro/utilitário; filtro; vitrines /carros/suv, /carros/seda...). Endereço do anúncio com o nome
  do carro (`lib/linkVeiculo.ts`, antigo redireciona 308). "Enviar proposta" foi feito e REMOVIDO a pedido
  do Rafael (propostas absurdas): contato só por WhatsApp/Ligar.
- 08/10/2026 (Mobiauto — concorrente com ~62 usados em Teixeira): selo "Super preço" (≥10% abaixo da FIPE) /
  "Bom preço" (`lib/precoFipe.ts`, `SeloPreco` no CartaoVeiculo); "Situação do veículo" (`veiculos.condicoes`,
  `lib/situacaoVeiculo.ts`: IPVA pago, licenciado, único dono, revisões em dia, laudo, garantia — cadastro, selo,
  filtro ?cond=); busca por parcela (REMOVIDA em 26/11/2026 — ver Histórico);
  estilos (`lib/estilos.ts`: /carros/primeiro-carro, familia, economicos, trabalho, 4x4). Tabela FIPE pública
  (`/tabela-fipe` com `components/ConsultaFipe`, `/tabela-fipe/[carros|motos]/[marca]` com os modelos; no sitemap;
  API Parallelum ~1000/dia → listas em cache 7 dias, valor 1 dia; NÃO criar página por modelo/ano com valor).
  Página /lojas (lojas com veículos à venda, filtro por cidade); fotos deslizáveis no card (`components/GaleriaCard`,
  até 6); comparar veículos (`lib/comparar.ts` no aparelho, até 3; `BotaoComparar`, `BarraComparar`, /comparar).
- 09/10/2026: card novo (modelo Mobiauto + nosso): MARCA MODELO / versão, km e ano com ícones, preço + "ou ≈ R$/mês",
  botão WhatsApp no card (conta como contato) + "Ver detalhes", cidade com "a X km" após "Perto de mim"
  (`lib/pertoDeMim.ts`, localização só na memória da aba; botão na BarraBusca; permissão NSLocationWhenInUse no iOS).
  Planos diferenciados (fase17, `veiculos.prioridade` calculada pelo banco): Premium/vitalício = 2 (vitrine "Ofertas em
  destaque" na página inicial — `components/VitrinePremium`, logo da loja no card, "Loja Premium"); Profissional e
  período grátis = 1 (borda + "Destaque"); Básico/particular = 0. Listas ordenam por prioridade. Painel no celular
  reorganizado + menu da conta com "Sair". Cadastro de particular sem veículo/cidade. App iPhone no TestFlight.
- 13/10/2026: relatório mensal das lojas (`lib/relatorioMensal.ts`): dia 1º o cron prepara e manda por e-mail; aba
  "Relatórios" no /admin com botão WhatsApp (wa.me do número do Rafael, mensagem pronta; opção A — API oficial do
  WhatsApp só quando houver muitas lojas); resumo no painel (`components/RelatorioPainel`). Selo "Loja verificada"
  (`components/SeloVerificada`, botão Verificar no /admin → Lojas; para qualquer loja conferida, pagante ou não).
  Planos: Rafael inseguro com valores — sugerido preço de lançamento (R$49/20, R$99/50, R$179/ilimitado + "preço de
  fundador"); AINDA NÃO DECIDIDO. Lacunas vs grandes portais: importar estoque (maior obstáculo), vídeo, avaliações.
- 13/10/2026: filtro de ano De/Até (`components/CampoAnos`, ano_max); menu da página Anunciar corrigido; página Lojas com
  a sessão (contas liberadas veem lojas de teste). Carrossel no topo da página inicial estilo Mobiauto
  (`components/CarrosselTopo`, fotos Pexels em `public/banners/`): encontre o carro, banners pagos, app (só quando
  `APP_ANDROID/APP_IPHONE.publicado` em `lib/site.ts` = true — ligar ao publicar; badge App Store está em inglês),
  FIPE, anuncie (fora dos apps). Banners pagos (fase22): vendidos pelo Rafael por Pix/WhatsApp para lojas e negócios
  do ramo, 4 vagas, sem desconto Premium; aba "Banners" no /admin (`components/AdminBanners`), etiqueta "Patrocinado",
  contagem de vistos/cliques (`contar_banner`), e-mail ao admin 3 dias antes de vencer. Lojas Premium NÃO entram no
  carrossel (decisão do Rafael). Planos: Rafael decidiu manter 3 planos (âncora do "mais popular") com preços de lançamento 69/129/249 (fase23).
- 15/10/2026: aba "Visitas" no /admin (`components/AdminVisitas`, `components/ContadorVisitas` no layout → `/api/visitas`,
  função `painel_visitas`): pessoas por dia (código anônimo que muda todo dia), site × Android × iPhone, aparelho, origem,
  páginas, buscas. Não conta admin nem localhost. Detalhe 90 dias, depois `visitas_totais` (cron). Botão de olho nas senhas.
- 2FA nas contas principais. App instalável (PWA), arrastar fotos, revisão de celular (375/320px).
- Marca nova (01/10/2026), do manual em `C:\Users\rafae\AutoRegiao-Logo-Novo` (só PNG, sem vetor): logo AR, laranja
  #FF6600, grafite #1A1A1A, Exo 2 nos títulos (h1–h3). Slogan trocado para "COMPRE | VENDA | ANUNCIE" (o manual
  dizia "financia", que o site não faz). Peças em `public/marca/` e `public/icones/`; `components/Logo`.
  Para impressão grande (fachada, adesivo), pedir ao designer o arquivo vetorial.
  16/10/2026: logo VETORIZADO por mim (vtracer, a partir do logo-completo.png; versões fundo claro/escuro) e arquivos de
  plotagem do Fiat Punto 4 portas branco em `docs/plotagem-carro/` (laterais 1:1, vidro traseiro microperfurado A/B,
  folha para o adesivador; scripts em `_scripts/`; pacote `docs/AutoRegiao-plotagem-Punto.zip`). Reusar o vetor para telões/folhetos.
  O logo foi **gerado com IA** (confirmado pelo Rafael): na Google Play, ícone e banner rotulados como "criados com IA"
  (capturas de tela não). Sugestão pendente: redesenho em vetor por designer e registro da marca no INPI.

- 16/10/2026: ANÚNCIO FLUTUANTE pago (fase28, `anuncios_flutuantes`): bolinha com logo + selo (ex.: -10%) no canto inferior
  esquerdo; ao tocar abre cartão (frase, linha verde, botão WhatsApp/link, "Patrocinado"); "x" esconde até o dia seguinte.
  Até 5 vagas (`VAGAS_FLUTUANTE` em `lib/banners.ts`), 1 sorteado por visita (sessionStorage). Só na inicial, /veiculos e
  vitrines (não na página do anúncio). Contagem: visualizações/aberturas/cliques (`contar_flutuante`). Admin: aba Banners →
  "Anúncio flutuante" (`AdminPublicidade`, `AdminFlutuantes`, `/api/admin/flutuantes`). E-mail 3 dias antes de vencer.
  Também: busca de loja por nome em /lojas (`BuscaLojas`), logo do topo 40px.

- 28/10/2026: material impresso EM FABRICAÇÃO: folder dos lojistas (100 un., A4 2 dobras, gráfica do folder) e folheto dos
  compradores (Zap, 150×200 couchê 115g 4x4, PDF/X-1a). Distribuir só no lançamento. Ao chegar: testar os QR no impresso.

- 29/10/2026: página **"Divulgar"** no painel (`app/painel/divulgar`, `lib/divulgar.ts`, `app/api/divulgar/*`): post de 1 carro
  (frase opcional de lista pronta numa faixa amarela; Status 1080×1920 e feed 1080×1350) + kit da loja (Status, quadrado,
  cartaz A4 com QR). Imagens geradas no servidor (`next/og`, fontes TTF em `assets/fontes/`, QR com a lib `qrcode`).
  Quem tem: período grátis, Profissional, Premium e vitalício; posts com frase por semana: 2 (grátis/Profissional) / 4
  (Premium/vitalício). Básico: no site vê convite dos planos; nos apps o item nem aparece. iPhone sem menu de compartilhar
  → imagem abre grande para "tocar e segurar". Testado pelo Rafael no Android e no iPhone em 29/10: OK.
  30/10: carrossel com as 4 imagens novas do Rafael (`comprar-showroom`, `app-motorista`, `fipe-sofa`, `anuncie-vendedora` em
  `public/banners/`; campo `posicao` no slide ajusta o recorte; imagens com lado escuro usam `largura: "100%"`).
  (Falhas do Next.js 16.2.7 corrigidas em 17/12/2026.)

- 05/11/2026: PDF da identidade visual em `docs/identidade-visual/` e camisa para sublimação total em `docs/camisa-sublimacao/` (tamanho M de referência, PDF 1:1 e SVG editável; falta aplicar o molde real; sem CorelDRAW neste computador, então não há .cdr).
- 09/11/2026: a bolinha do anúncio flutuante passeia pela tela inteira (trecho a cada 7 s) e balança a cada 6 s (pedido do Rafael, ciente do risco nas revisões do Google/Apple); volta ao canto ao abrir o cartão; parada com "reduzir movimento". Logo do flutuante: quadrada, 500×500 px.

- 12/11/2026: folders dos lojistas e panfletos dos compradores ENTREGUES; carro plotado; uniformes em confecção; QR do impresso
  testados e OK (iPhone e Android). Prospecção de lojistas no RD Station CRM (grátis): 37 lojas importadas. Ainda 0 lojas reais no site.
  Apostilas de treinamento em PDF (capa + logo no topo de cada página, prints do celular com marcações):
  1 `kit-lojistas/TREINAMENTO-VENDAS`, 2 `kit-lojistas/MENSAGENS-E-ROTEIRO`, 3 `ROTEIRO-LANCAMENTO`,
  4 `kit-lojistas/CADASTRO-LOJA-E-VEICULOS` (nova: criar conta, painel, perfil, cadastrar veículo). Prints recortados em
  `docs/kit-lojistas/prints/` (loja de teste Auto Paulista; refazer com loja real depois do lançamento).
- 18/11/2026: **REPASSE ENTRE LOJISTAS** (ideia do Rafael): `/repasse` (lista com filtros + "Meus repasses"), `/repasse/novo`
  (cadastro/edição, FIPE, até 5 fotos, "usar um anúncio meu"), `/repasse/[id]` (fotos, preço x FIPE, reparos, WhatsApp/Ligar da loja).
  Só lojistas: trava no banco (RLS `pode_ver_repasse`) + login no `proxy.ts`; fora do Google (noindex). Gravação só pelas rotas
  `/api/repasse*` (`lib/repasseServidor.ts`). Limite 4 carros ativos por loja (não conta no plano). **Fica FECHADO até o Rafael
  clicar "Liberar para os lojistas" no /admin → Lojas** (`components/AdminRepasse`); antes disso só o admin e a Auto Paulista veem.
  Liberado: lojas com CNPJ, não demonstração e plano em dia (inclusive período grátis). Link no painel (menu lateral + cartão no Resumo).
  Termos 5.5. Negociação direta entre as lojas (o site não intermedeia).
- 20/11/2026: apostilas 1, 2 e 4 com **Sumário + Apresentação** depois da capa, SEM número de página (a numeração do conteúdo
  já impresso não mudou). Textos das apresentações em `docs/kit-lojistas/APRESENTACAO-*.md`; folhas avulsas para imprimir
  frente e verso em `*_FOLHA-sumario-e-apresentacao_frente-e-verso.pdf`. Gerador em `docs/kit-lojistas/_scripts/apostila/`
  (LEIA-ME com os comandos; aceita `--sumario` e `--apresentacao=<md>`). Apostila 3 (`docs/ROTEIRO-LANCAMENTO`) reescrita
  com a situação de 20/11 e calendário relativo ao "Dia L" (data em aberto). Foto do grupo de WhatsApp: `docs/marca-whatsapp/grupo-capa-*.png`.

- 23–25/11/2026: WhatsApp de pessoa física: resposta rápida **/particular** e 2 imagens do Catálogo (avulso 30 dias R$19,90 /
  60 dias R$29,90; `catalogo.py`, margem 160 para o catálogo não cortar). Pagamento continua SÓ no site (decisão do Rafael).
  **24/11: início das visitas aos lojistas.** Questionário das visitas no Google Forms "Visita a lojistas - AutoRegião"
  (conta Google do admin, RESTRITO, respostas numa planilha do Google; links na memória da conversa, não no repositório).

- 26/11/2026: lojista da WL Veículos marcou uma Hilux como vendida sem querer → botão **"Desfazer venda"** no painel
  (aba Vendidos), prazo de 7 dias para o lojista, admin sempre; carro volta pausado; relatórios gravados intocados.
- 26/11/2026: **estimativa de parcela REMOVIDA do site** (decisão do Rafael: número não é real). Saíram o "ou ≈ R$/mês" do card
  e do anúncio, o simulador (entrada/prazo/1,49%), a linha da comparação, o filtro "Parcela até" e os atalhos "Por parcela" da
  inicial; `lib/financiamento.ts` apagado; `?parcela_max=` antigo é ignorado. No anúncio de LOJA (particular não) ficou o cartão
  "Quer financiar este veículo?" com o botão **"Fazer simulação do financiamento"** → WhatsApp da loja com mensagem de interesse em
  financiar (conta como contato de WhatsApp). Termos 1 ajustado. Fichas: tirada "Busca por valor de parcela estimada" do
  `docs/app-store-ficha.md` — **a descrição publicada na App Store ainda cita isso: trocar na próxima versão do app** (Google Play:
  atualizar o texto da ficha no Play Console). PLANO-MARKETING ainda cita "busca pela parcela" (ideia antiga, não usar).

- 26/11/2026 (pedido do Rafael no cadastro): carroceria "Picape" aparece como **"Picape / Caminhonete"** (`rotuloCarroceria`;
  valor gravado continua "Picape" para a busca não se dividir; vitrine "Picapes e caminhonetes à venda"). Cores: lista maior
  (`lib/cores.ts`, 22 cores) + **"Outra cor (digitar)"** (até 30 letras; anúncio antigo com cor fora da lista abre no campo de texto).

- 12/12/2026: **voltar (gesto do iPhone / botão do Android) não sai mais do painel para o início**: abas do painel e do
  Repasse no endereço (`?aba=`), etapas do novo anúncio (`?etapa=`, sem perder o que foi digitado), depois de publicar voltar
  vai para "Meus anúncios" (evita anúncio repetido), foto ampliada e imagem do Divulgar fecham com o voltar
  (`lib/parametroUrl.ts`: `useParametroUrl`, `useFecharAoVoltar`). Situação em 12/12: 3 lojas reais (WL 17 carros, Daniel 1,
  B & e 0 e sem WhatsApp), nenhum anúncio novo desde 27/11; picos de visitas em 05–07/12 e 11/12 eram robôs na Tabela FIPE.

- 17/12/2026: aba **"Contatos"** no /admin (`components/AdminContatos`, `/api/admin/contatos`; o quadro "Contatos (30 dias)" do Resumo
  abre ela): últimos contatos (carro, loja, WhatsApp/ligação, hora) e carros mais procurados. Contatos e visualizações do /admin
  não contam mais carros de demonstração. Abas do /admin também no endereço (`?aba=`). Menu do /admin vira "três risquinhos" até 1000px.

- 17/12/2026: **Next.js 16.2.7 → 16.4.6, React 19.2.9** (19 avisos do `npm audit`, 2 críticos → 0). Escolhida a 16.4.6 porque a 16.5.3 saiu no
  mesmo dia. Testado: build, 56 endereços comparados com o site no ar, imagens do Divulgar. Telas com login: conferência do Rafael após publicar.
  Primeiro anúncio real de pessoa física (Onix 2014); arte em `docs/redes-sociais/carros/`.

## Pendências (em ordem sugerida)
**Roteiro do lançamento (13/10/2026): `docs/ROTEIRO-LANCAMENTO.md`**. Etapas, responsáveis, checagem final em 30/10
e lançamento sugerido em 03/11/2026. Seguir e marcar por lá.

1. **App na Google Play (TWA)** — em andamento:
   - ✅ Conta de desenvolvedor criada (pessoal, nome público "AutoRegião", e-mail público contato@, taxa paga;
     perfil de pagamentos com o nome legal completo **Rafael Ferraz Barbosa**, igual ao documento).
   - ✅ Verificações do Play Console concluídas (identidade, dispositivo Android, telefone) em 01/10/2026.
   - ✅ App criado no Play Console: "AutoRegião: Carros da Região", pacote `br.com.autoregiao.app`, grátis, pt-BR.
   - Configuração do app ("Termine de configurar seu app"): ✅ Política de privacidade (/privacidade, atualizada
     para cobrir app/alertas/favoritos/Resend); ✅ Detalhes do login (conta demo `revisao@autoregiao.com.br`,
     loja "Demonstração AutoRegião" em plano premium até 01/10/2027 — senha só com o Rafael; instruções PT/EN;
     desativar a loja depois da aprovação). ⏳ Próximas: Anúncios (Não) ✅, Classificação de conteúdo, Público-alvo
     (18+), Segurança dos dados, Apps governamentais (Não), Recursos financeiros (nenhum), Saúde (Não), Categoria
     e contato, Ficha da loja (✅ textos, ícone, banner e 5 capturas enviados em 02/10) — respostas em `docs/google-play-ficha.md`.
   - ⚠️ **Antes de pedir produção:** verificar a política de pagamentos do Google Play para a assinatura dos planos
     das lojas (Mercado Pago dentro do app/TWA). Se necessário, esconder a compra de planos no app Android
     (lojista assina pelo site). Questionário IARC respondido como "sem compra de itens digitais".
   - ✅ 02/10/2026: todas as 11 tarefas de configuração concluídas; faixa "Teste fechado - Alpha" com país Brasil,
     testadores = Grupo do Google `testadores-autoregiao@googlegroups.com` (qualquer pessoa pode entrar; só
     proprietário posta/vê membros), feedback contato@; versão 1.0.2 (código 3) **enviada para revisão do Google**.
     Link de participação aparece na aba Testadores depois da aprovação. Os 14 dias contam a partir daí.
   - ✅ assetlinks.json com 3 impressões SHA-256 (chave do Google em uso 26:2D:E7…, chave anterior clássica
     1F:FE:49…, chave de envio B3:AA:21…) — verificado "linked: true" na API do Google.
   - Próxima versão do app: subir `appVersionCode` para 4 no `gerar.cjs` (o campo do nome é `appVersion`).
   - Testadores: usar Grupo do Google (groups.google.com) em vez de lista de e-mails; mandar 15–16 convites.
   - Teste no celular do Rafael com o .apk funcionou (abertura nova aprovada: opção B, grafite + logo completo).
   - ✅ Pacote gerado: projeto em `C:\Users\rafae\autoregiao-android` (Bubblewrap core, `br.com.autoregiao.app`,
     targetSdk 36, versão 1.0.2/3: logo novo, abertura em grafite com o logo completo — gerador em `android-ferramentas\gerador\gerar.cjs`; ele também troca a imagem da abertura). Arquivos assinados em `...\autoregiao-android\publicar\` (`.aab` para a loja,
     `.apk` para testar). Ferramentas (JDK 17, Android SDK) em `C:\Users\rafae\android-ferramentas`
     (o `sdkmanager`/`android.exe` é bloqueado pelo Controle Inteligente de Aplicativos do Windows — o Gradle baixa
     o SDK sozinho; NÃO desligar essa proteção). Montar: `gradlew.bat bundleRelease assembleRelease` com
     JAVA_HOME/ANDROID_HOME apontando para essas pastas; assinar com jarsigner (aab) e zipalign+apksigner (apk).
   - Chave de envio: `android-ferramentas\chave\autoregiao-upload.jks` (alias `autoregiao`). Senha guardada pelo
     Rafael no Gerenciador de Senhas do Google ("play.google.com / autoregiao - chave do app"); cópia do .jks no
     Google Drive dele. Para assinar daqui, a senha está criptografada (DPAPI, só abre no usuário do Windows dele)
     em `android-ferramentas\chave\senha-protegida.dpapi`: em PowerShell,
     `[System.Net.NetworkCredential]::new("", (Get-Content <arquivo> | ConvertTo-SecureString)).Password`
     → pôr em `$env:KS_SENHA` e usar `-storepass:env KS_SENHA` / `--ks-pass env:KS_SENHA`. Nunca exibir a senha. SHA-256 `B3:AA:21:8C:...:7E:8C:0C` já em `public/.well-known/assetlinks.json`
     (validado pela API do Google). **Depois do 1º envio, acrescentar a impressão digital da chave de assinatura
     do Google Play** (Play Console → Integridade do app) no assetlinks.json.
   - Textos da ficha e respostas dos questionários: `docs/google-play-ficha.md`. Imagem de destaque 1024×500 e ícone 512
     já em `autoregiao-android\publicar\`. Capturas de tela (5, 1080×1920, com moldura) também lá — refazer com anúncios reais antes do lançamento.
   - ✅ 06/10/2026: Painel do Play Console marca "12+ testadores aceitaram" (Rafael diz 16 instalados).
     Falta só "14 dias com 12+ testadores" — previsão ~20/10/2026; o botão "Solicitar a produção" libera sozinho.
     Pedir aos testadores para não desinstalar e abrir o app 2–3x/semana; juntar opiniões para o questionário.
   - ✅ 20/10/2026 08:38: **pedido de acesso à produção ENVIADO** (14 dias com 12+ testadores cumpridos; respostas em
     `docs/google-play-ficha.md`). Google responde por e-mail em até ~7 dias. Depois: publicar a versão na faixa Produção.
   - ✅ 21/10/2026 08:38: **ACESSO À PRODUÇÃO APROVADO** pelo Google (e-mail "Your app has been granted Google Play production
     access"). Próximo: ligar "Publicação gerenciada", criar versão de produção (1.0.3/código 4, só Brasil) e enviar para
     revisão; publicar de fato no lançamento (03/11) e então `APP_ANDROID.publicado = true` em `lib/site.ts`.
   - ✅ 21/10/2026: publicação gerenciada ATIVADA; versão de produção 1.0.3 (código 4, promovida do alpha) + país Brasil
     ENVIADAS para revisão ("Alterações em análise"). Depois de aprovar ficam em "Alterações prontas para publicação" →
     clicar "Publicar" em 03/11. Avisos do Console para a próxima versão Android: ponta a ponta (SDK 35), APIs de ponta a
     ponta descontinuadas e restrição de orientação/redimensionamento em telas grandes (não bloqueiam).
   - ✅ 23/10/2026: **APP ANDROID PUBLICADO NA PLAY STORE** (Rafael clicou "Publicar 2 mudanças"; página pública confirmada).
     `APP_ANDROID.publicado = true` (QR /app leva Android à Play Store). Slide "Baixe o app" do carrossel desligado
     (`SLIDE_APP_LIGADO`). 29/10: slide LIGADO com a imagem enviada pelo Rafael (`public/banners/app-motorista.jpg`, foto em toda a largura) e selo oficial da App Store em português (`public/banners/app-store.svg`).
1b. **App Store (iPhone)** — decidido em 05/10/2026: mesmo modelo "app que usa o site" (nada de app
   independente). Para passar na revisão da Apple: notificações push (alertas de carro novo), compartilhar nativo,
   tela offline; botão "Excluir minha conta" dentro do app (regra 5.1.1); sem compra de planos dentro do app
   (regra 3.1.1). Montagem num Mac na nuvem (Codemagic). Custo: US$99/ano. Previsão: 2–3 semanas.
   Concorrente CarroSP tem apps separados do site, nota 2,7 nas duas lojas (usuários dizem que o site é melhor).
   - ✅ (05/10) Sem compra de planos dentro dos apps: `lib/appLoja.ts` (`useEmAppDaLoja`) detecta o app
     (`?origem=app` na abertura do Android, referrer `android-app://`, user agent `AutoRegiaoApp` no iPhone) e
     esconde preços/planos/cupons em /anunciar, /painel e /painel/planos. Assinatura só pelo site.
   - ✅ (05/10) Botão "Excluir minha conta" no Perfil da Loja (`components/ExcluirConta`, `/api/conta/excluir`,
     `supabase/fase9-excluir-conta.sql`, rodado em 05/10). Loja com pagamentos
     fica anonimizada (registro fiscal); sem pagamentos é apagada. Admin não se exclui por aí.
   - ✅ (05/10) Projeto do app iPhone em `app-ios/` (Capacitor 8, ver `app-ios/LEIA-ME.md`) + `codemagic.yaml`
     (Mac na nuvem → TestFlight). Site: `lib/nativo.ts` (compartilhar nativo, notificações), `components/OuvinteNativo`,
     alertas por notificação no app (`alertas.push_token`, `supabase/fase10-push.sql`, `lib/push.ts` APNs direto).
     Variáveis a criar na Vercel depois da conta Apple: `APNS_CHAVE_P8`, `APNS_CHAVE_ID`, `APNS_TIME_ID`.
     ✅ 06/10/2026: inscrição no Apple Developer feita pelo SITE (developer.apple.com, pessoa física, nome
     RAFAEL FERRAZ BARBOSA, ID Apple rafaelferrazf@hotmail.com) — pelo app pedia documento físico, que ele não tem;
     pelo site não pediu. 1ª cobrança RECUSADA pelo banco (compra internacional à noite; "Duplicate order" ao tentar de novo).
     09/10: a conta liberou "conclua a sua compra"; novo pedido feito de dia (cartão Visa no nome dele, CEP e telefone
     preenchidos) → pedido D005334001; COBRANÇA APROVADA no banco em 09/10; conta ATIVA em 09/10.
     ✅ 09/10: App ID "AutoRegiao" (br.com.autoregiao.app, Push Notifications) registrado; chave APNs "AutoRegiao Push"
     (Sandbox & Production, Team Scoped) criada — .p8 baixado (cópia no Drive do Rafael); APNS_CHAVE_P8/_ID/TIME_ID na Vercel (Production).
     ✅ 09/10: app no App Store Connect ("AutoRegião: Carros da Região", SKU autoregiao-ios, pt-BR); chave de API "Codemagic"
     (Gerente de apps) cadastrada no Codemagic como integração "AutoRegiao"; Codemagic (login GitHub, acesso só ao repo
     autoregiao, Personal Account): certificado "AutoRegiao Distribuicao" (Apple Distribution, gerado pelo Codemagic) e perfil
     "AutoRegiao App Store" (criado no portal da Apple, ENVIADO MANUALMENTE com esse Reference name) — o yaml aponta os dois
     pelo nome (a busca automática falhava; cuidado: a tela do Codemagic chegou a mostrar itens repetidos, e apagar o
     "repetido" apagou o único). submit_to_testflight: false (teste interno não precisa de revisão).
     ✅ 09/10: 1ª montagem OK (compilação 5, versão 1.0.0) → TestFlight, grupo interno "Equipe" com o Rafael → app ABRIU
     no iPhone dele (barra de status ok, site carregando).
     ✅ 09/10: nova compilação com faixa grafite fixa atrás da barra de status (`AppViewController` em
     SceneDelegate.swift — o site passava por baixo da hora) e permissão de localização ("Perto de mim") —
     testada no iPhone: OK. Mudanças só do app (faixa, abertura, permissões) exigem nova montagem + atualizar no TestFlight.
     ✅ 14/10: compilação 10 (commit d4628e2) com localização nativa (@capacitor/geolocation — a do WKWebView nunca
     respondia) → "Perto de mim" OK no iPhone; "Avisar neste celular" OK (tinha corrida: escutar "registration" ANTES de
     register()). Tela temporária /diagnostico-app removida. Próximo: ficha da App Store (textos, palavras-chave,
     capturas 6,9", rótulos de privacidade) e envio para revisão.
     ✅ 14/10: ficha completa (textos, 7 capturas, privacidade com 10 tipos de dados, classificação etária com conteúdo
     gerado por usuário e publicidade = Sim, preço Grátis, disponível SÓ no Brasil, lançamento MANUAL) → versão 1.0.0
     (compilação 10) ENVIADA PARA REVISÃO em 14/10/2026 ~15:10. Não mexer na conta revisao@ até a resposta. Depois de
     aprovado: liberar no dia do lançamento e pôr `APP_IPHONE.publicado = true` em `lib/site.ts`.
     20/10: ainda "Aguardando revisão" (6 dias); contrato de apps gratuitos Ativo; pedida REVISÃO ACELERADA
     (developer.apple.com/contact/app-store → "request an expedited app review") → Apple ACEITOU ("We'll expedite review").
     Se for rejeitado, o reenvio volta sozinho para a fila acelerada.
     20/10 11:01: REJEITADO (4.1b marca; 2.1 conta com plano vencido; 2.1b modelo de negócio; 2.1a fechava em "Tirar foto"
     no iPad por falta de NSCameraUsageDescription). Corrigido: compilação 11 (câmera/fotos no Info.plist, testada no iPhone),
     no app sem convite para pagar pelo site, conta `revisao.vencido@autoregiao.com.br` (loja "Demonstração Plano Vencido",
     vencida em 10/10; `supabase/revisao-apple-conta-vencida.sql`), resposta em `docs/app-store-ficha.md` seção 7.
     ✅ 20/10: REENVIADO (1.0.0 build 11) → "Aguardando revisão" na fila acelerada.
     22/10 12:07: REJEITADO só por 3.1.1 (cadastro de empresa no app; print da Apple = /cadastro com "Lojista" no iPad).
     Corrigido NO SITE (sem nova compilação): dentro dos apps o /cadastro é só de comprador, /anunciar mostra "Já anuncia?
     Entrar" + WhatsApp de atendimento (texto neutro; NÃO direcionar ao site — proibido), 1º anúncio de pessoa física não é
     criado no app. Resposta = `docs/app-store-ficha.md` seção 8; respondido e reenviado (build 11) em 22/10.
     27/10: REJEITADO de novo por 3.1.1 (iPad, build 11). Corrigido no site: DENTRO DOS APPS NÃO HÁ CADASTRO NENHUM (nem de
     comprador — decisão do Rafael: comprador não precisa de conta); só "Entrar". /cadastro no app = "Cadastro indisponível no app".
     No site normal tudo igual. Resposta = `docs/app-store-ficha.md` seção 9 + vídeo da tela do iPhone; respondido e reenviado (build 11) em 27/10.
     ✅ 29/10/2026: **APP iPHONE APROVADO** pela Apple (1.0.0 build 11), liberado pelo Rafael e NA APP STORE (página pública ok;
     a API de busca da Apple demora mais para listar). `APP_IPHONE.publicado = true` → slide com os 2 selos e /app leva iPhone à App Store. Não mexer nas contas revisao@/revisao.vencido@ (usadas em toda versão nova). Logo do topo agora em vetor (`public/marca/logo-horizontal.svg`).
     Próximos (antigo): app no App Store Connect → Codemagic (login GitHub, integração "AutoRegiao" com chave de API) → TestFlight
     no iPhone dele → capturas 6,9" → ficha, privacidade (rótulos) → revisão. Não testado num iPhone ainda.
   - Android 1.0.3 (código 4, abre em `/?origem=app`) gerado e assinado em `autoregiao-android\publicar\` —
     ✅ enviado ao teste fechado em 05/10 (em revisão).
2. **Mercado Pago em produção** — ✅ 07/10: chaves e webhook de produção na Vercel; chave Pix (e-mail) cadastrada
   na conta MP; pagamento REAL de R$89 por Pix (loja "MaisCAr", mibososantos@gmail.com) aprovado e aplicado sozinho
   (Rafael decidiu NÃO estornar — vale como venda; Básico até 06/11/2026). E-mails de pagamento aprovado
   (`lib/avisosPagamento.ts`): lojista + admin ("Nova assinatura: …"); filtro no Gmail do admin marca como
   importante (marcador "Vendas AutoRegião") → aviso no iPhone pelo app Gmail. O app do MP não avisa vendas online.
3. ✅ 2FA em todas as contas importantes (Mercado Pago e Supabase em 08/10).
4. ✅ 17/12/2026: 30 lojas fictícias e 450 carros apagados (fase35). **Ficaram por decisão do Rafael:** Auto Paulista com 22 carros de
   demonstração (só a própria Auto Paulista e revisao@ veem; o Gmail de admin saiu da lista em 17/12 para ver o site como o comprador), MaisCAr e as contas revisao@/revisao.vencido@ (Apple/Google). Falta: revisar /termos e /privacidade.
8. **Importar estoque dos lojistas (AutoCerto):** 17/12/2026 enviado pelo formulário de autocerto.com/Contato o pedido para ser portal parceiro
   (resposta em contato@ ou no WhatsApp do AutoRegião; sem resposta até 21/12, ligar 4003-3006, seg–sex 9h–18h). Confirmado no site deles: já
   publicam em portais regionais (Carro SP, Seminovos BH); integrador custa R$ 70/mês ao lojista; a loja precisa ter conta no portal.
   Falta saber: requisitos, API (eles enviam) ou XML (nós lemos), custo e prazo. Só construir depois da documentação; carros entram pausados.
   Papito Veículos parece usar o AutoCerto (a confirmar com eles; não citar sem autorização). CarroSP lê um XML por revenda a cada 2 h.
5. Futuro: App Store (US$99/ano), notificações push, planos pagos para particulares.
7. **Refazer os prints das apostilas (pedido do Rafael em 16/11/2026, adiado por ele):** a Auto Paulista virou Premium
   (fase33) e ganhou capa nova, mas os prints de `docs/kit-lojistas/prints/` ainda mostram "Vitalício" e a capa antiga.
   Refazer painel-topo, perfil, divulgar, inicio-logado, loja e anuncio-topo; trocar no texto da Apostila 4 "no lugar de
   'Vitalício'" por "no lugar de 'Premium'"; gerar de novo os PDFs das apostilas 1, 2 e 4. Precisa do Rafael logado na
   Auto Paulista numa janela do Edge (porta 9556), como da outra vez.
6. **Redes sociais (assunto guardado pelo Rafael em 04/11/2026, retomar depois):** (a) ele ainda vai publicar os 6 Stories e criar os 4 Destaques pelo celular (arquivos e tabela em `docs/redes-sociais/lote-2/LEGENDAS.md`); (b) mais posts e Stories só DEPOIS que os lojistas entrarem; ritmo sugerido: boas-vindas a cada loja nova, 2–3 carros reais por semana, 3–5 Stories, 1 dica e 1 Reels por semana, sempre com OK do lojista e marcando a loja; até lá, 1 post por semana se a entrada demorar; (c) decidir se volta ao treinamento e às mensagens a promessa simples "post de boas-vindas para cada loja nova"; (d) campanha para lojistas: faltam cidades, verba e a forma de pagamento na conta de anúncios (Rafael cadastra).
