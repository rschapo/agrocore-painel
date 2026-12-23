# Changelog — Painel Diário AgroCore

Registro cronológico das mudanças **de engenharia/processo** neste projeto (workflows, regras da
rotina, estrutura/layout do painel, decisões de escopo). **Não** registra as atualizações diárias
de conteúdo em si (preços, notícias do dia) — essas já ficam no histórico de commits do
`agrocore-bot` e são renovadas todo dia útil; aqui só entra o que muda **como** o painel é mantido.

Formato de cada entrada: data, o que mudou, por quê (quando não for óbvio), commit(s) relacionado(s).
Para o "porquê" em prosa mais longa, ver o histórico completo em
`Claude\Projects\AgroCore (Corporativo)\09 - Painel Diario (Mercado, Macro e Agro)\05 - Historico de Decisoes\`.

> **Como manter este arquivo:** toda vez que uma mudança de engenharia/processo for feita (novo
> workflow, nova regra em `rotina-diaria.md`, mudança de layout, mudança de escopo), adicionar uma
> entrada nova no topo (mais recente primeiro), no mesmo commit que faz a mudança.

---

## 2026-12-23 — Aba Grãos sem as linhas vencidas de café e clima

- Aprovado pelo usuário: saem "Colheita & exportação de café (BR)" e "Clima grãos (EUA)", com dados de julho a outubro.
- `rotina-diaria.md` (item 2 da revisão de 22/12): as linhas só voltam com leitura nova, datada e dentro da idade máxima.

## 2026-12-23 — Frango/Suíno passa a usar a carcaça suína

- Aprovado pelo usuário: a relação dividia frango abatido por suíno **vivo** (≈ 1,55). Agora usa a carcaça suína
  especial, como Suíno/Boi (≈ 0,95 com preços de 22/dez). Quebra de série: o valor novo não se compara com o antigo.
- `rotina-diaria.md` (item 8 e tabela de fontes) e legenda da tabela em `index.html`. Suíno/milho continua no vivo.

## 2026-12-22 — Fórmula das relações Boi/Frango e Suíno/Boi

- Fórmula aprovada pelo usuário: tudo em R$/kg de carcaça, com a arroba do boi dividida por 15. Boi/Frango usa o
  frango congelado; Suíno/Boi usa a carcaça suína especial (não o vivo). Os dois preços têm de ser da mesma data.
- `rotina-diaria.md` (item 8 da revisão de 22/12 e tabela de fontes): regra de cálculo e fonte da carcaça suína.
- `index.html`: as duas linhas deixam de ser `n/d` e a tabela ganha legenda. Saiu a frase que ainda tratava o farelo
  de soja como não confirmado. Ovos/Frango e Leite/cesta de lácteos continuam sem fórmula.

## 2026-12-22 — Fontes sem CEPEA/Notícias Agrícolas direto, rotação do conteúdo e validação da página

- **Fontes:** leite UHT, muçarela e farelo de soja passam ao atacado semanal do PR (SEAB-PR/DERAL), lido por um
  passo novo do workflow (`.github/scripts/deral-atacado.py`). Futuro do boi pela Farmnews. Leite em pó fica `n/d`.
  Indicadores CEPEA por veículos que os publicam com data. Resumo de buscador deixa de ser fonte.
- **`rotina-diaria.md`:** nova seção no início, que prevalece sobre as regras antigas, consolidando as revisões
  semanais (Issues #26 a #33): idade máxima de cada valor, limites de tamanho de Briefing/Alertas/Fontes,
  bastidor da rotina só no log, hora de Brasília, status sanitário com fonte datada.
- **`index.html`:** 370 KB → ~243 KB. Saíram fatos vencidos do Briefing e dos Alertas (parte ainda de agosto e
  setembro), anotações internas e 40+ blocos antigos da aba Fontes.
- **`daily-update.yml` / `watchdog.yml`:** datas em Brasília; `schedule` só entre 05h e 18h BRT; validação do
  JavaScript e das abas antes do commit (`.github/scripts/validar-painel.js`), com descarte da edição quebrada;
  deploy com até 3 tentativas e Issue se falhar; aviso quando Conab ou DERAL falham.

---

## 2026-12-22 — Praças e fontes da tabela por UF sem o Notícias Agrícolas

- **Causa:** Notícias Agrícolas em 403 para a rotina desde ~13/nov. De 12/nov a 10/dez a tabela repetiu
  valores antigos sem data (MG e BA desde 30/set); corrigido em parte pela rotina em 11/dez.
- **Praças novas (decisão do usuário):** SP Ourinhos/Sorocabana e soja RS Passo Fundo (AgRural), PR Toledo
  (DERAL), BA Oeste da Bahia (AIBA), soja SC média estadual semanal (Conab).
- **Regras novas:** data obrigatória em valor que não seja do último dia útil; Conab como reserva única após
  5 dias úteis; Notícias Agrícolas suspenso nesta tabela. Uso da AgRural autorizado, segundo o usuário.
- **`daily-update.yml`:** o passo da Conab entrega soja e milho de 12 UFs e tenta o download até 4 vezes.

---

## 2026-11-10 — Site publica só a página e o logo

- Os workflows `deploy.yml` e `daily-update.yml` e o `deploy.sh` passam a publicar uma pasta com apenas
  `index.html` e `logo-agrocore.png`. Antes publicavam a raiz do repositório, e `readme.md`,
  `prompt-claude-code.md`, `rotina-diaria.md`, `deploy.sh`, `changelog.md` e o PDF antigo ficavam abertos
  no endereço do site. A página não usa nenhum outro arquivo (é autocontida). Prévia testada antes:
  página e logo com 200, demais arquivos com 404.

## 2026-11-07 — Marca "Briefing AgroCore" e endereço www.agrocoregestao.com.br/briefing

- O produto passa a se chamar **Briefing AgroCore**. Endereço público: `https://www.agrocoregestao.com.br/briefing`,
  servido por proxy pelo site institucional (regra 200 em `site/_redirects` daquele site). O endereço
  `velvety-torrone-71a5ac.netlify.app` continua funcionando, para não quebrar links já publicados.
- `index.html`: novo `<title>`, `meta description`, `canonical` para `/briefing`, tags `og:*`/`twitter:card`
  (imagem `og-agrocore.png` do site institucional) e rótulo "Briefing AgroCore · Mercado · Macro · Agro" no cabeçalho.
- `rotina-diaria.md` e `PROMPT-CLAUDE-CODE.md`: regra nova para o robô não alterar esses itens.
- Commit: ebbcec2.

## 2026-10-07 — Tabela "Indicadores de referência (CEPEA/ESALQ)" e arroz do TO pela Conab

- **"Média Brasil (CEPEA)" renomeada** para "Indicadores de referência (CEPEA/ESALQ)", com a coluna
  "Praça do indicador" (soja Paranaguá, milho Campinas/ESALQ-B3, arroz RS/Senar-RS): não é média
  nacional. A 1ª linha da tabela por UF virou "Indicador CEPEA (sj: Paranaguá | mi: Campinas | ar: RS)".
- **Arroz do TO: de n/d para Conab semanal, média do estado** (preço recebido pelo produtor, arroz em
  casca), a partir da rotina de 08/10. Pesquisa: Lagoa da Confusão, Pium e Formoso não têm cotação
  pública legível (Agrolink em imagem, Planeta Arroz parado em 23/04, Conab municipal parada em jan/26).
  Soja e milho do TO seguem Palmas/AgRural; Paraíso, Caseara e Marianópolis também não têm cotação.
- **`daily-update.yml`:** novo passo "Pre-carregar Conab" baixa o `PrecosSemanalUF.txt` (~13 MB, acima
  do limite do WebFetch) e entrega só as linhas do TO no prompt. Se o download falhar, a rotina mantém
  o último valor por até 3 semanas.

---

## 2026-10-07 — Gráficos de grãos no Brasil em R$ (soja, milho, arroz)

O usuário pediu, na aba Gráficos, o preço dos grãos em reais no Brasil, além do bushel de Chicago.

- **3 séries novas no `seriesMap`:** `sojabr` (CEPEA Paranaguá, R$/sc 60kg), `milhobr` (ESALQ/B3
  Campinas, R$/sc 60kg) e `arrozbr` (CEPEA/Senar-RS, R$/sc 50kg), no grupo novo "Grãos no Brasil
  (R$/sc · CEPEA)" do seletor. São os mesmos valores da tabela "Média Brasil (CEPEA)".
- **Histórico preenchido** a partir das edições diárias no git (9/jul a 6/out: 63 pontos de soja, 62 de
  milho e 37 de arroz), pela **data de referência do CEPEA**, como em `cafe`. Edições de 9/jul (fase de
  implantação, valores corrigidos depois) ficaram de fora.
- No grupo Commodities, as opções viraram "Soja (Chicago)" e "Milho (Chicago)".
- **`rotina-diaria.md`:** nova regra para acumular o ponto do dia nas 3 séries, sem repetir data de
  referência e sem gravar "a confirmar".

---

## 2026-09-28 — Praças de milho de SC/RS pela produção e regra de "última cotação válida"

O usuário apontou soja/milho de SC e RS em "a confirmar (desde 25/set)" e pediu a praça de
referência pelo critério de maior produção. Pesquisa: IBGE/PAM 2024 (tabela 5457) cruzado com as
fontes diárias legíveis.

- **SC milho: Palma Sola → Campos Novos** (maior produtor de SC) e **RS milho: Não-Me-Toque →
  Passo Fundo**, ambas via **AgRural** (decisão do usuário). Não-Me-Toque só cotou milho em 2 de 10
  pregões. Os maiores produtores de soja (Campos Novos, Abelardo Luz, Tupanciretã, Cruz Alta) não têm
  cotação de soja pública, então **a soja segue Palma Sola (SC) e Não-Me-Toque (RS)**, ambas com
  cotação em 7–8 de 10 pregões.
- **Causa real do "a confirmar":** as praças ficaram sem cotação só em 24–25/set. Nova regra: se o dia
  estiver "s/ cotação", publicar a última cotação válida da mesma praça com a data dela (até 5 dias
  úteis). Proibido trocar de cidade dentro da mesma célula.
- **AgRural:** o aviso legal do site veda a reprodução total ou parcial das tabelas sem autorização
  escrita e só permite citação pontual por imprensa. O usuário decidiu usar os valores pontuais com
  referência expressa à fonte; a regra manda citar "AgRural" com link e nunca reproduzir a tabela.
  Pedir autorização escrita à AgRural fica recomendado.

Commit com `[skip ci]`, sem republicar o site; o `index.html` é corrigido pela rotina seguinte.

## 2026-09-28 — PDCA #18 aplicado (1ª execução do acordo "aplicar o consensual")

Issue #18 (PDCA de 28/09) lida e conferida contra o `index.html` publicado antes de aplicar.
Só regra em `rotina-diaria.md`; o `index.html` é corrigido pela rotina na próxima execução.

- **Rotação de Notícias com contagem obrigatória** (Act 1 e 2): teto de 25 cards e 1 card por tema
  recorrente (Focus, IPCA, IPCA-15, Copom, WASDE, GDT), com registro no Briefing. Motivo: a regra de
  26/09 era descritiva e não mordeu — conferido: **120 cards, 6 de Focus e 5 de Copom** em 28/set.
- **5 células de custo de ração/preços relativos** (Act 3, parte consensual): obrigatório datar a
  pendência e dizer o insumo que falta; tentativa de fonte para o farelo (Notícias Agrícolas, quadro
  Paranaguá). **O cálculo das 4 relações de troca não foi autorizado**: a fórmula aguarda decisão
  do usuário (ver comentário na Issue #18).
- **Lácteos** (Act 4): 403 do CEPEA `leite-derivados-atacado` é intermitente (a página abriu
  normalmente em 28/09 à tarde, com UHT até 21/set) → repetir o `WebFetch` no fim do run; teto de
  defasagem (sem variação "no mês" sobre leitura de junho). O fallback sugerido
  (`noticiasagricolas.com.br/cotacoes/leite`) **não** cobre UHT/leite em pó, só o preço ao produtor.
- **Mês × 30 dias** (Act 5): **não aplicado como proposto** — a premissa estava errada. Frango e
  suíno têm, no `seriesMap`, pontos distintos em 26/ago e 31/ago com o mesmo valor (7,30 e 4,86), então
  o percentual igual é correto. Acrescentado esclarecimento: proibido é reusar o mesmo ponto, não
  mostrar valores iguais vindos de pontos diferentes.
- Menor (Check 5): proibido escrever "resolvido nesta execução" para resolução de run anterior.

Commit com `[skip ci]`, sem republicar o site.

## 2026-09-26 — Backlog do PDCA aplicado (13 Issues abertas, nenhuma com comentário)

Auditoria das Issues abertas do PDCA (#2 a #17) a pedido do usuário. Constatação de processo:
**nenhuma das 13 Issues abertas tinha um único comentário** — o ciclo escrevia relatório toda
segunda, mas ninguém aplicava nem fechava, então as mesmas recomendações se repetiam há semanas.
Aplicado agora o que era regra, mais um ajuste de infraestrutura:

**Regra (`rotina-diaria.md`):**
- **Link obrigatório em toda notícia**, com autoverificação (contar `news-item` vs cards com
  `<a href>`). Auditoria: **123 de 124 cards sem link** — regra existia desde o início e estava
  100% descumprida (Issue #5, julho).
- **Proibido publicar rótulo interno** (`(a retirar)`, `(a atualizar)`, TODO). Caso aberto desde
  julho: `SC/RS/PR (a retirar)` visível na tabela "Suíno vivo por praça" (Issue #3). Regra manda
  manter as linhas e apagar só o rótulo — removê-las já foi apontado como regressão na #15.
- **Varredura de pendências no fim de cada execução**: toda "a confirmar"/"n/d" precisa de data
  `(desde DD/mmm)` ou de motivo estrutural. Auditoria: **27 de 38 ocorrências sem data** (#17).
- **Rotação da aba Notícias**: teto de ~25 cards, expiração acima de ~15 dias e **1 card por tema
  recorrente** (a aba chegou a **124 cards**, com 4 boletins Focus convivendo — #16).
- **Leite: checar a cada execução se saiu mês novo** do CEPEA (#17). Observação: a suspeita de
  atraso não se confirmou — o painel exibia `jul/26`, que era de fato a última leitura publicada.
- **Lácteos e exportação (decisão do usuário):** "Leite UHT (atacado SP)" vira **"Leite UHT
  (Sudeste)"** com indicador **diário** do CEPEA (`leite-derivados-atacado.aspx`, que abre por
  `WebFetch` — ao contrário da página de grãos); a mesma fonte destrava "Leite em pó industrial",
  parada em jun/26. "Carne bovina (exportação)" vira **`n/d` estrutural mensal**: o Comex Stat está
  atrás de Cloudflare e bloqueia acesso automatizado; preenchimento oportunista por release
  público (Secex/ABIEC/ABPA), citando fonte e mês (#8, #10).
- **Colunas "Mês" e "30 dias" diferenciadas** (decisão do usuário): "Mês" ancora no fechamento do
  mês anterior, "30 dias" em 30 dias corridos; proibido exibir as duas com valor e data idênticos
  (#10).

**Infraestrutura (`daily-update.yml`):**
- Adicionado `concurrency: { group: daily-update, cancel-in-progress: false }`. Corrige a **causa
  raiz** do incidente de 26/08 (Issue #12, diagnosticado no PDCA #14): o run das 09:22 levou 49 min
  e ainda não tinha commitado quando o das 10:07 começou; como o guard "já rodou hoje?" olha
  **commit** e não **run em andamento**, os dois rodaram completos em paralelo e colidiram no push.
  Agora o segundo run espera na fila e, ao chegar a vez, pula em segundos ao ver o commit do bot.
  `cancel-in-progress: false` é proposital: não matar um run no meio da pesquisa. YAML validado com
  PyYAML antes do push.

## 2026-09-26 — Fim das pendências crônicas: praças de UF, arroz, JPY/BRL e futuro do boi

Usuário apontou o bloco "item a resolver" do Briefing, que vinha repetindo as mesmas pendências há
semanas. Diagnóstico: cinco problemas distintos, todos por **falta de fonte acessível**, não por
falha da rotina. Pesquisa de fontes feita nesta data; mudanças só em `rotina-diaria.md` (o
`index.html` é corrigido pela própria rotina na próxima execução).

1. **Praças de soja/milho sem cotação pública (SP/PR/SC/TO/MA-PA).** Nenhuma fonte cobre Ribeirão
   Preto, Cascavel, Chapecó, Pedro Afonso ou Porto Nacional. Decisão do usuário: **trocar as
   praças** para as que têm cotação diária — SP Cândido Mota, PR Marechal Cândido Rondon, SC Palma
   Sola, RS Não-Me-Toque (via Notícias Agrícolas mercado físico), TO Palmas e MA Balsas (via
   AgRural). Sem perda de série: essas células nunca tiveram histórico.
2. **AgRural (`agrural.com.br/precossojaemilho/`) vira fonte primária** de soja/milho por praça:
   diária, R$/60 kg, FOB, e a única legível que cobre TO, MA e PA. PA só tem **Barcarena (porto)** —
   as maiores produtoras do estado não têm cotação pública; regra manda identificar como porto.
3. **Grão Direto rebaixada a fonte secundária.** Dois motivos: os preços só existem no HTML dentro
   de um bloco **JSON-LD**, que o `WebFetch` descarta (a página "parece vazia" tendo dados); e em
   várias praças a ausência é real ("não encontramos ofertas na sua região", confirmado em Gurupi).
   Além disso são ofertas de compradores, não indicador único.
4. **Arroz: Uruguaiana e Turvo descartadas** (Notícias Agrícolas e Planeta Arroz parados em
   23/04/2026; Agrolink não entrega valor no HTML; IRGA dá 403; Epagri/Cepa só painel/planilha).
   RS passa ao **indicador estadual CEPEA/Senar-RS** (diário, mesma fonte do card do topo — era isso
   que deixava o arroz parado em "ref. 10/set"); SC e TO viram `n/d` estrutural.
5. **JPY/BRL via API PTAX do BCB** (`olinda.bcb.gov.br/.../CotacaoMoedaPeriodo`, JSON, datas em
   `MM-DD-AAAA`, registro `tipoBoletim=Fechamento`). Vira fechamento oficial, sem "≈" — a linha
   estava "aguardando nova leitura" desde 15/set.
6. **Futuro boi (BGI, B3) via quadro "BRASIL (B3)" da Notícias Agrícolas.** Estava "a confirmar
   desde 9/jul" e ainda citava o contrato BGIQ26, vencido em agosto; a regra agora obriga a reler o
   vencimento da página a cada execução.

Commit publicado com `[skip ci]`, sem republicar o site no dia.

## 2026-09-15 — Tabela "Cana-de-açúcar & Etanol" congelada desde julho: fonte e regra dedicadas

Usuário notou que a tabela da aba Commodities não atualizava desde julho. Diagnóstico pelo
histórico do `index.html`: açúcar cristal parado em "ref. 30/jul" (último commit que mexeu: 31/07),
etanol hidratado/anidro em "ref. jul/26" e ATR Consecana-SP em "mar/26" — **sem nenhuma marcação
"a confirmar"**. Causa: `rotina-diaria.md` não tinha instrução/fonte para essa tabela (só a menção
genérica "CEPEA açúcar/etanol", e o CEPEA bloqueia `WebFetch` com 403); a rotina não mexia nela e
nenhum alerta pegava, porque o resto do `index.html` mudava todo dia. O PDCA semanal também não
detectou (nenhuma menção nas Issues #2–#16).

Mudança (só em `rotina-diaria.md` — o `index.html` será corrigido pela própria rotina na execução
de 16/09):
- Nova seção "Cana-de-açúcar & Etanol": fonte validada **Notícias Agrícolas**
  (`noticiasagricolas.com.br/cotacoes/sucroenergetico`), com a seção exata de cada indicador, a
  cadência de cada um (açúcar diário, etanol semanal), limite de defasagem, fallback
  (CEPEA/UDOP) e formato de "a confirmar" com o último valor datado.
- **ATR Consecana-SP vira `n/d` estrutural**: desde jun/2026 o Consecana-SP publica o ATR mensal só a
  assinantes. A Observação passa a trazer o Consecana-PR como referência pública, identificado como PR.
- Legenda da tabela corrigida (dizia que os valores "são preenchidos pela rotina via CEPEA").

Commit publicado com `[skip ci]`, sem republicar o site no dia.
 (novo workflow, alerta em 2 camadas)

Resposta ao incidente do mesmo dia (ver entrada abaixo): não havia nenhum alerta quando o
**gatilho em si** falha antes de chegar ao GitHub (ex.: token do cron-job.org expirado) — os
alertas existentes ("index.html não mudou", "push falhou") vivem dentro do `daily-update.yml` e só
disparam se um run começar. Implementado em duas camadas, por canal:

1. **`.github/workflows/watchdog.yml` (novo)** — roda 1x/dia útil às 11:00 UTC (~08h BRT), depois
   das 3 tentativas do `daily-update.yml`. Não depende de nenhum gatilho externo: checa
   `git log --author=agrocore-bot` e, se não houve commit hoje, abre uma Issue de alerta com
   diagnóstico (checar cron-job.org por erro HTTP, checar `schedule` nativo, comando pronto para
   disparo manual). Trava contra Issue duplicada no mesmo dia, mesmo padrão do
   `weekly-review.yml`.
2. **E-mail nativo do cron-job.org** (ativado pelo usuário em 27/08) — notificações ligadas nos
   dois jobs (`Agrocore_Panel` e `Agrocore_PDCA`): "execution fails" (avisa já na 1ª falha),
   "succeeds after it failed before" e "cronjob will be disabled because of too many failures".
   É a camada mais rápida para o caso específico de token expirado, já que dispara no momento da
   falha, não só na manhã seguinte via watchdog.

## 2026-08-27 — Token do cron-job.org expirado (401) causou apagão total de 1 dia; renovado

Usuário reportou "o painel hoje não atualizou". Investigação (`gh run list`) mostrou: (1) nenhuma
execução de nenhum gatilho rodou em 27/08 antes das ~12h30 UTC (nem `schedule` nativo, nem
`workflow_dispatch` do cron-job.org); (2) olhando o histórico completo por tipo de evento, **o
cron-job.org não dispara com sucesso desde 13/08** — todas as execuções bem-sucedidas entre 14/08
e 26/08 vieram do `schedule` nativo do GitHub, que por "melhor esforço" cobriu o gatilho externo
quebrado por 2 semanas sem que ninguém notasse, até falhar também em 27/08 e expor o problema.
Causa raiz confirmada no painel do cron-job.org: token fine-grained `agrocore-cron-trigger`
(criado 14/07/2026) **expirado**, gerando `401 Unauthorized` em toda tentativa desde então.

Ações: (1) disparo manual (`gh workflow run daily-update.yml -f force=true`) para atualizar o
painel do dia; (2) token regenerado no GitHub (mesmo nome/permissões, nova expiração — **anotar
a data escolhida e criar lembrete de renovação antes de vencer, para não repetir esse gap**);
(3) valor novo colado no header `Authorization` dos dois jobs do cron-job.org (`Agrocore_Panel` e
`Agrocore_PDCA`); (4) Test Run confirmado 204 em ambos. O Test Run do PDCA disparou um
`workflow_dispatch` real fora do ciclo semanal, gerando a Issue #13 (27/08) — fechada como
artefato de teste, sem ação necessária (revisão semanal real segue às segundas).

**Gap identificado para o futuro:** não há hoje nenhum alerta automático quando o `cron-job.org`
para de disparar — só percebemos porque o `schedule` nativo também falhou no mesmo dia. Considerar
monitorar isso (ex.: alertar se não houver nenhum commit de `agrocore-bot` até um horário-limite,
independente da causa).

## 2026-08-26 — Site publicado com marcadores de conflito de merge; trava adicionada no deploy.sh

O site em produção (Netlify) mostrou por um período marcadores de conflito de merge não
resolvidos (`<<<<<<< HEAD` / `=======` / `>>>>>>> 011efc2`) espalhados pelo `index.html`
publicado — usuário reportou via prints. Investigação: nem o `index.html` local (que estava
1 mês desatualizado, parado em 27/jul) nem o `index.html` do GitHub (`origin/main`, em dia até
26/ago) continham marcadores de conflito — ou seja, o arquivo publicado com defeito não veio
do fluxo git normal, veio de um `./deploy.sh` rodado em algum momento sobre uma cópia local com
um merge malfeito que nunca chegou a ser commitada. Corrigido publicando a versão limpa e atual
de `origin/main`. **Prevenção:** `deploy.sh` agora recusa publicar (`exit 1`) se o `index.html`
tiver qualquer marcador de conflito (`<<<<<<<`/`=======`/`>>>>>>>`) — evita que isso se repita.

Achado paralelo (ainda não resolvido — ver decisão pendente com o usuário): havia uma mudança
local não commitada, aparentemente de ~11/08/2026, implementando um banner de consentimento de
cookies (LGPD) que gate-ia o carregamento do Google Analytics — nunca foi enviada ao GitHub, e
por isso a rotina automática seguiu publicando o GA4 sem consentimento por pelo menos 2 semanas.
Preservada via `git stash` para decisão do usuário sobre reaplicar ou descartar.

## 2026-07-15 — 1ª atualização 100% automática bem-sucedida (cron-job.org)

Primeira vez que o painel atualizou sozinho de ponta a ponta, sem nenhum disparo manual do
usuário ou do Claude. O **cron-job.org disparou 2 vezes** (09:02 e 10:02 UTC, ambos evento
`workflow_dispatch`, ~1h de intervalo): a 1ª chamada (09:02 UTC) fez o trabalho real — pesquisou,
editou `index.html`, commitou (`7884407 Atualizacao diaria do painel (2026-07-15)`) e publicou, em
16m30s; a 2ª (10:02 UTC) foi **corretamente pulada pelo guard** em 6 segundos, reconhecendo que já
havia commit do `agrocore-bot` datado de hoje — exatamente o comportamento desenhado em 14/07.
Rodapé/cabeçalho institucionais permaneceram intactos (regra de proteção respeitada).

Nota de fuso: o cronjob está configurado com timezone `America/Cuiaba` no cron-job.org — essa
zona é **UTC-4 (hora do Amazonas)**, uma hora **atrás** de `America/Sao_Paulo`/BRT (UTC-3). Os
horários reais observados (09:02/10:02 UTC = 06:02/07:02 BRT) sugerem que o cronjob está
disparando ~1h mais tarde em BRT do que o valor numérico configurado sugere à primeira vista. Não
é um problema funcional (a rotina roda de manhã de qualquer forma, dentro da janela útil), mas
vale corrigir a timezone do cronjob para `America/Sao_Paulo` se for importante que os horários
batam exatamente com BRT.
Sem commit de código — registro operacional.

## 2026-07-14 — Rodapé institucional AgroCore + contato no cabeçalho

A pedido do usuário, adicionado rodapé institucional (visível em todas as abas, fora dos painéis
que trocam por tab): logo (reaproveitado do `<header>` via JS, sem duplicar o base64 no arquivo),
nome/link para `agrocoregestao.com.br`, frase de posicionamento, e 5 links de contato/redes
(site, e-mail, WhatsApp, Instagram, LinkedIn) com ícones SVG inline e `aria-label`, mais a linha
legal (razão social/CNPJ/cidade). Cores de marca: fundo `#17351F`, links/ícones `#C69E38`, texto
branco. Também adicionado um bloco compacto de 4 ícones de contato no cabeçalho, ao lado do
título — escondido em telas ≤700px (`.agc-header-contact{display:none}`) para não poluir mobile;
o rodapé continua completo e acessível em qualquer tamanho de tela.

Validado localmente (preview + inspeção DOM/CSS computado, já que a ferramenta de screenshot do
navegador falhou nesta sessão): todos os links com `href`/`target`/`rel`/`aria-label` corretos,
contraste de fundo exato (`rgb(23,53,31)`), logo do rodapé sem distorção (83×42px, mesma
proporção do original), responsivo sem overflow horizontal em mobile (375px) nem desktop.
Aprovado pelo usuário antes de publicar.
Commit: ver `index.html`.

## 2026-07-14 — Fonte validada para Grãos & Softs (CBOT/ICE): Investing.com

Tabela "Grãos & Softs (CBOT/ICE)" (aba Commodities) ficava sempre "a confirmar (desde 9/jul)" —
não havia fonte/tática documentada para settle de bolsa americana (só CEPEA/Brasil estava
coberto). `WebFetch` direto nas páginas do **Investing.com** (`investing.com/commodities/us-*`)
deu preço + variação do dia + horário em tempo real, limpo, para soja/milho/trigo/café ICE/
açúcar #11/algodão — preenchidas as 6 células. É dado **intradia** (mercado americano em sessão,
~08h52 BRT), não o settle final — rotulado como tal na Observação e na nota de metodologia do
rodapé (que antes dizia genericamente "a confirmar"). `rotina-diaria.md` documenta as 6 URLs e o
aviso de não confundir intradia com fechamento.
Commit: ver `index.html` e `rotina-diaria.md`.

## 2026-07-14 — Gatilho externo (cron-job.org) como principal; guard estendido a workflow_dispatch

3º dia seguido (10/07, 13/07, 14/07) em que o `schedule` nativo do GitHub Actions **não disparou
nenhuma das 3 tentativas**. Decisão do usuário: usar um serviço de cron externo dedicado
(**cron-job.org**) chamando a API REST do GitHub (`POST
.../actions/workflows/daily-update.yml/dispatches`) como gatilho principal, mantendo o `schedule`
nativo só como reserva adicional (sem custo em manter).

Configurado pelo usuário: conta no cron-job.org, token fine-grained do GitHub (permissão só
`Actions: write`, escopo só este repositório), cronjob `Agrocore_Panel` chamando o endpoint com
headers `Authorization: Bearer <token>`, `Accept: application/vnd.github+json`,
`X-GitHub-Api-Version: 2022-11-28`, body `{"ref":"main"}`. Validado com Test Run → `204 No
Content` → run real apareceu no GitHub Actions no mesmo segundo.

**Bug encontrado e corrigido na hora:** o guard de "já rodou hoje" só se aplicava ao evento
`schedule` — mas o cron-job.org dispara via `workflow_dispatch` (a mesma porta de um disparo
manual), que o guard tratava como "sempre forçar". Isso faria o cron-job.org rodar em dobro com o
`schedule` nativo (ou com uma execução manual anterior no mesmo dia) todo santo dia, gastando
crédito à toa. Corrigido: adicionado input `force` (boolean, default `false`) ao
`workflow_dispatch`; o guard agora respeita "já rodou hoje" **também** para `workflow_dispatch`,
só ignorando a checagem se `force=true` for passado explicitamente.
Commit: ver `.github/workflows/daily-update.yml`.

## 2026-07-13 — Decisão do leite: "Leite ao produtor" (opção 1)

Usuário escolheu a opção 1 da decisão pendente registrada mais cedo hoje: a série de leite passa a
rastrear **"Leite ao produtor"** (CEPEA, captação, R$/litro, Média Brasil) — não mais UHT/varejo.
Renomeada a série no `seriesMap` de `leiteuht` para `leite` (valor real já publicado na tabela
comparativa: R$ 2,6474, ref. jun/26 — não é dado novo); opção do seletor da aba Gráficos atualizada.
Como o CEPEA publica esse indicador **mensalmente**, as colunas "Dia"/"Semana" da linha "Leite
(produtor)" na tabela de variação passam a mostrar **"n/d"** (não se aplica) em vez de "a
confirmar" — evita sugerir que um dado que estruturalmente não existe está "pendente".
Commit: ver `index.html` e `rotina-diaria.md`.

## 2026-07-13 — Correção estrutural da tabela "Variação por proteína" (preparado para amanhã)

Diagnóstico da tabela Dia/Semana/Mês/30d/12m (aba Proteínas), quase toda "a confirmar" apesar da
rotina rodar todo dia: (1) a rotina nunca usava o próprio histórico acumulado no `seriesMap` para
calcular Semana/Mês — só esperava uma fonte externa dar a variação pronta; (2) a série `suino`
rastreava **MG** (flat, 3 pontos repetidos) enquanto a tabela mostra **"Suíno vivo (SP)"** —
mismatch real entre o que é exibido e o que é calculado; (3) frango/ovos/leite recebiam ponto novo
raríssimas vezes (ovos tinha 1 ponto só, de fevereiro).

Decisão do usuário: suíno = **SP** (não MG). Leite fica **pendente** entre "Leite ao produtor"
(CEPEA, captação, mensal) e "Leite UHT" (varejo, o que está hoje no `seriesMap`) — 2 opções
apresentadas, sem escolha ainda.

Aplicado (sem tocar em nenhum valor "do dia" — a pedido do usuário, nenhuma atualização de
conteúdo foi feita hoje, só preparação estrutural):
- `rotina-diaria.md`: nova seção com a regra de calcular Semana/Mês/30d a partir do próprio
  `seriesMap` (tolerância de dias, rótulo com a data exata usada), regra de acumular ponto diário
  obrigatório nas 5 proteínas (mesmo sem mudança de valor), confirmação de suíno=SP, e a decisão
  pendente do leite documentada para não ser resolvida sozinha por engano.
- `index.html`: série `suino` corrigida de MG (3 pontos flat, errados) para SP (1 ponto real,
  10/jul, R$ 5,28 — já publicado na tabela "Suíno vivo por praça", não é dado novo).
- **12 meses**: nota registrada de que essa coluna não fecha organicamente tão cedo (série só
  começou em jun/jul/2026) — está correto ficar "a confirmar" por meses, não é bug.

Ainda **não testado**: a regra de auto-cálculo do `seriesMap` só vai rodar de verdade na próxima
execução automática (amanhã, 14/07).
Commit: ver `index.html` e `rotina-diaria.md`.

## 2026-07-13 — Descoberta e validação da fonte Grão Direto; 6 de 11 UFs preenchidas (soja/milho)

A pedido do usuário ("avalie opções, seria interessante ter essa informação"), testada a própria
tática de busca pontual recém-documentada. `WebSearch` por cidade trouxe resultados com datas
conflitantes (não confiável), mas `WebFetch` direto nas páginas do **Grão Direto**
(`graodireto.com.br/ofertas/<cultura>/<uf>/<cidade>/`) deu valores únicos e datados, confiáveis.
Preenchidas com dado real (ref. 10/jul, exceto milho MG ref. 12/jul): soja e milho de **MT, MS,
GO, MG, BA**, e soja de **RS**. SP, PR, SC, TO e MA/PA continuam "a confirmar" — o Grão Direto
mostrou contradição nessas páginas (diz "preços não disponíveis" ao mesmo tempo em que lista
ofertas de outras cidades) e por isso não foram usadas (regra de não inventar). `rotina-diaria.md`
atualizado com a tática validada: usar `WebFetch` direto (não `WebSearch`), sempre conferir a data
real da cotação (a página pode dizer "hoje" com cache de dias atrás), e não usar valor de página
com contradição de disponibilidade.
Commit: ver `index.html` e `rotina-diaria.md`.

## 2026-07-13 — Rótulo de praça-por-cultura da tabela de UF aplicado (estava pendente desde 10/07)

A regra da praça-por-cultura foi só *preparada* em 10/07 (CSS + instrução), mas o rótulo de fato
(`UF (sj: X | mi: Y | ar: Z)`) nunca chegou a ser aplicado — a rotina diária teve só 1 oportunidade
real desde então (13/07) e nessa rodada atualizou apenas a linha "Brasil (média CEPEA)", sem
mexer nos rótulos. Aplicado agora diretamente (reformatação mecânica, usando a tabela de praças-
padrão já definida em `rotina-diaria.md` — não depende de dado novo). `rotina-diaria.md` reforçado
com: (1) deixar explícito que manter o rótulo não é opcional/não depende de achar dado novo, e (2)
uma tática de busca mais concreta (busca pontual por célula: `cotação <cultura> saca <cidade> <UF>
hoje`, priorizando Notícias Agrícolas/Canal Rural, que já retornaram dado com sucesso, antes de
Agrolink/CEPEA diretos).
Commit: ver `index.html` e `rotina-diaria.md`.

## 2026-07-13 — 3ª tentativa de disparo automático (05:42/06:38/07:22 BRT)

A pedido do usuário, ampliado de 2 para **3 tentativas diárias** de disparo automático:
`05:42`, `06:38` e `07:22` BRT (`08:42`, `09:38`, `10:22` UTC) — nenhuma no topo da hora. Horários
ajustados uma vez logo em seguida (concentrados mais cedo, entre 05:42 e 07:22, em vez de se
estender até 08:47). O guard que já existia (pula se já houver commit do `agrocore-bot` datado de
hoje) cobre as 3 tentativas igualmente, então dias normais continuam gastando crédito de API só
uma vez, mesmo com mais horários configurados.
Commit: ver `.github/workflows/daily-update.yml`.

## 2026-07-13 — Cron de reserva no daily-update (2ª falha de disparo do schedule)

O `schedule` não disparou de novo (2ª vez — a 1ª foi em 10/07), mesmo com o cron já deslocado do
topo da hora. Investigado: workflow YAML íntegro, workflow "active", sem incidente óbvio no
GitHub Status. Conclusão: o gatilho `schedule` do GitHub Actions é mais instável do que o esperado
mesmo fora do topo da hora — offset sozinho não resolve. Corrigido com um **segundo horário de
disparo** (`38 10 * * 1-5` = 07:38 BRT, ~1h30 depois do principal) como reserva, mais um passo
"guard" que verifica se já existe commit do `agrocore-bot` datado de hoje: se sim, pula o resto do
job (evita rodar/gastar crédito em dobro num dia em que os dois cronjobs dispararem). O guard só
vale para o evento `schedule` — disparo manual (`workflow_dispatch`) sempre roda, mesmo que já
tenha rodado hoje. Corrigido painel do dia via disparo manual.
Commit: ver `.github/workflows/daily-update.yml`.

## 2026-07-12 — Cobertura de fim de semana/feriado na janela de pesquisa

A instrução original dizia "pesquise as últimas 24h", o que numa segunda-feira (ou 1º dia útil
após feriado) cobriria só a madrugada anterior — perdendo o pregão de sexta e qualquer fato
relevante de sábado/domingo (decisões de OPEP+ de fim de semana, geopolítica, clima/safra,
sanitário). Levantado pelo usuário antes da primeira segunda-feira real desta automação (o
pipeline só existe desde 09/07, uma quinta-feira). Regra reescrita: a janela agora é "desde a
última edição publicada" (verificando a data em "Atualizado em" no cabeçalho), com instrução
explícita de cobrir o fim de semana/feriado inteiro e usar a data certa do último pregão realmente
ocorrido.

**Validado em 13/07** (primeira segunda-feira real): o cabeçalho e o resumo executivo cobriram
corretamente "sexta (10/jul) a hoje, segunda-feira (13/jul)", usando o fechamento de sexta como
último pregão e trazendo fatos do fim de semana que teriam passado batido (WASDE de 10/jul, ameaça
de tarifa dos EUA sobre o Brasil com decisão esperada por volta de 15/jul).

## 2026-07-12 — Notícias: tabela → cards (mobile-first)

A tabela de 5 colunas da aba Notícias dificultava a leitura no celular. Reaproveitada a classe CSS
`.news-item` (existia, sem uso) no mesmo estilo de card já validado em Alertas/Briefing. Aplicado
também nas tabelas menores da aba (Maquinário, Top 5 temas). `rotina-diaria.md` atualizado para
manter esse formato dali em diante.
Commit: `0d47d59`

## 2026-07-10 — Tabela de UF: praça de referência por cultura

A praça mais representativa pode variar por cultura dentro do mesmo estado (ex.: TO — soja em
Pedro Afonso, milho em Porto Nacional, arroz em Lagoa da Confusão). Novo rótulo
`UF (sj: Cidade | mi: Cidade | ar: Cidade)` + CSS dedicado (`.uf-table`) + seção nova em
`rotina-diaria.md` com praças-padrão e regra de estabilidade. Diagnosticado que a maioria das
células fica "a confirmar" por bloqueio de scraping do Agrolink (limitação de fonte, não bug).
Commit: `68cfd5e`

## 2026-07-10 — Push concorrente derrubou um commit da rotina diária

Um push manual (ajuste de cron) coincidiu com o `git push` final de uma execução do
`daily-update.yml`, que falhou (non-fast-forward) e foi mascarado por `|| true` — o site publicou
certo, mas o commit não chegou ao repositório. Recuperado manualmente; workflow passou a tentar
rebase + retry automático e, se falhar mesmo assim, abre uma Issue de alerta.
Commits: `338101a`, `4e1d3e6`

## 2026-07-10 — Cron do daily-update: 07:07 → 06:08 BRT

Ajuste a pedido do usuário (cobre os fechamentos do dia anterior com folga e fica fora do horário
comercial de uso do Claude). Mesmo ajuste replicado no `weekly-review.yml`.
Commit: `338101a`

## 2026-07-10 — Descoberto: `schedule` do GitHub Actions não disparou

O cron original (`0 10 * * 1-5`, exatamente no topo da hora) não disparou em 10/07 — nenhum run
apareceu no horário esperado. Causa provável: o gatilho `schedule` do GitHub Actions é
*best-effort* (documentado pelo próprio GitHub) e horários exatos de hora cheia são os mais
congestionados. Crons deslocados para fora do `:00` (`daily-update` em `:08`, `weekly-review` em
`:12`) como mitigação parcial — **não elimina o risco, só reduz**.
Commit: `fc4fd0d`

## 2026-07-09 — PDCA semanal criado (`weekly-review.yml`)

Novo workflow (segundas, inicialmente 08:00 BRT): revisa os commits/logs da semana e abre uma
Issue com relatório Check/Act. Não edita nenhum arquivo sozinho — decisão de aplicar sugestões é
sempre humana. Primeira execução (Issue #1) já achou uma falha real mascarada (ver abaixo).
Commit: `e0dfaea`

## 2026-07-09 — Corrigida falha silenciosa no daily-update (Issue #1 do PDCA)

O `daily-update.yml` marcava sucesso mesmo quando o passo do Claude não fazia nenhuma alteração
(por falta de permissão de WebSearch/WebFetch, corrigido no mesmo dia — ver abaixo). Adicionada
checagem de `git status --porcelain -- index.html`: se nada mudou, é tratado como falha (não como
"dia sem novidade") e abre uma Issue de alerta. Também incorporadas 5 regras sugeridas pelo PDCA em
`rotina-diaria.md` (não fingir atualização com fontes indisponíveis, revisar ressalvas órfãs, seta
sempre com magnitude, "a confirmar" nunca leva seta/variação, rastrear idade de placeholders).
Commit: `e4b273d`

## 2026-07-09 — Migração para fonte única: Git + GitHub + GitHub Actions

Projeto migrado de arquivo local + publicação manual para: repositório GitHub
(`rschapo/agrocore-painel`, público) + 2 workflows (`deploy.yml`, `daily-update.yml`) + secrets
(`NETLIFY_AUTH_TOKEN`, `NETLIFY_SITE_ID`, `ANTHROPIC_API_KEY`). Tarefa agendada local (Claude Code)
desativada para não haver duas rotinas concorrentes. Três bugs encontrados e corrigidos no processo:
`GITHUB_TOKEN` só-leitura bloqueando commit, `claude -p` sem permissão de rede (`--allowedTools`
ausente), e um erro de indentação YAML introduzido e corrigido na mesma sessão.
Commits: `d32a30c`, `dfd9ead`, `d49b447`, `bb1aff7`

## 2026-07-07 — Entrega inicial e primeira publicação manual

Pacote inicial (`index.html`, `deploy.sh`, `rotina-diaria.md`, `README.md`) recebido de uma sessão
anterior do Claude Cowork. Primeira publicação manual no Netlify (site `velvety-torrone-71a5ac`
criado). Node.js e Netlify CLI instalados via `winget`.
