# Continuar o trabalho (passagem entre sessões)

## Cole isto na primeira mensagem da nova sessão

> Abra o repositório `brennoaugustopersonal/estudo`, na branch `claude/confident-dirac-73rxt3`,
> leia `docs/CONTINUAR.md` inteiro e continue de onde parou. Objetivo: auditar e corrigir o app
> em ciclo (método Gauntlet Loop) até uma rodada completa terminar sem nenhum erro. Só depois
> publicar. Responda em português e dê notícias curtas do andamento.

## Onde estamos

- Todo o trabalho está nesta branch, à frente da `main`. **Nada disto está no ar.**
- Publicar = fazer merge na `main` (o Cloud Run publica sozinho; mudança em `firestore.rules`
  dispara o workflow de regras). **Não fazer merge antes de uma rodada sem erro.**
- Rodadas 1 a 45: corrigidas. Último resultado dos testes (depois da rodada 45):
  425 passaram, 0 falharam, `tsc` sem erros.
- Rodada 46: lida inteira, **com erros ainda não corrigidos** (abaixo).

## Próximos passos, em ordem

1. Corrigir os achados da rodada 46:
   - `eng-ctb-nat-22`: o comentário apresenta "apreensão do veículo" (art. 210 do CTB) como
     penalidade vigente. O inciso IV do art. 256 foi revogado pela Lei 13.281/2016. Avisar no
     comentário e procurar o mesmo problema em outros textos do app.
   - `real-pcal2022delegado-cg-i34`: o comentário diz "crime próprio" para o art. 122 do CP.
     O termo está errado (não exige qualidade especial do agente). Trocar por "crime autônomo".
   - `real-pcma2018esp-q25`: a questão é sobre o texto antigo da Lei de Improbidade. A nota só
     fala do fim da culpa; falta dizer que os arts. 14 e 16 mudaram. O comentário diz
     "documentos que o comprovem": conferir o texto do art. 14, § 1º, em `src/data/leis/`.
   - `real-fgvcbmerj2022-q67` (heredograma) e `real-pces2022delegado-q10` (ícone): conferir se
     a imagem existe no campo da questão e aparece na tela.
   - Aula `prf-carga-peso-amarracao-tacografo`: "os 2 t de excesso" → "as 2 t de excesso".
2. Se mudar título ou conteúdo de aula: `npm run gerar:indice-teoria`.
3. `npm run lint` e `npm test`; commit e push.
4. Rodada 47: `bash scripts/auditoria/rodada.sh 47 1010 2020 3030` e ler **todos** os trechos.
   Repetir (47, 48…) com sementes novas até uma rodada sem erro.
5. Com a rodada limpa, no build final com emuladores (`VITE_FIREBASE_EMULATORS=true npm run build`
   e `node --import tsx scripts/qa-local-server.mjs`; emuladores de auth e firestore pelo
   `firebase-tools`, projeto do `firebase-applet-config.json`): paywall, aviso de lei, aulas
   guiadas, jornadas por carreira, salvamento na nuvem, compra/bloqueio/atraso com Stripe falso,
   botão "treinar (todas as carreiras)" e "Buscar em todas as carreiras" (claro/escuro,
   computador/celular). Nunca fazer cobrança ou reembolso real.
6. `npm run test:rules`, `npm run audit:conteudo`, `npm run gauntlet`.
   Limites do gauntlet: JS inicial ≤ 300 kB gzip; área do aluno ≤ 260 kB. Nada disso foi
   rodado de novo nas correções mais recentes (desde as rodadas 31–38).
7. Publicar (já autorizado pelo dono, **condicionado a zero erros**): atualizar os números em
   `marketing/README.md` e `marketing/roteiros-ugc.md`, PR, merge, conferir o site no ar e que
   um arquivo protegido responde 403 sem sessão.
   Site: https://metaconcursos-731386967254.southamerica-east1.run.app

## Regras de conteúdo (não quebrar)

- Dado de edital só com fonte oficial e link; sem fonte, "modelo de referência".
- Lei só com texto conferido em fonte oficial. Questão autoral aparece como treino, com motivo
  por alternativa; questão real com banca, ano e link.
- Nada de número inventado, "a banca costuma cobrar", truque de chute, depoimento ou promessa de
  aprovação. Não citar nome de banca em exemplo autoral.
- "A banca pode…", dicas de leitura atenta e o que caiu numa prova específica e conferida são
  aceitáveis. Comentário de questão oficial pode citar a justificativa oficial.
- Testes que protegem isso: `src/utils/conteudoEdital.test.ts` e `conteudoCoerencia.test.ts`.

## Dicas técnicas

- Questões oficiais: `src/data/provasReais/*.json` (JSON compacto). Editar localizando o `id` e
  o campo `x` (comentário), conferindo que houve exatamente uma troca.
- Trocas de texto com acento: usar Python com conferência de contagem, não `sed`.
- Busca ampla com regex em `src/data` estoura o tempo: varrer com Python, pulando `leis/`.
- A amostra omite o "comando" do flashcard e mostra `undefined` nas alternativas oficiais:
  não são defeitos.
- Fontes oficiais que responderam: `cdn.cebraspe.org.br`, `apis.cebraspe.org.br`, `www.gov.br`,
  `www2.camara.leg.br`. O Planalto recusou acesso (não contornar). Numa conta nova, esses
  endereços podem precisar ser liberados na rede do ambiente.

## Pendências só do dono

- Segredo `FIREBASE_RULES_DEPLOY_SERVICE_ACCOUNT_JSON` no GitHub.
- Uma compra real e um reembolso de teste.
- Revisar os Termos de Uso; descrição pública e e-mail de suporte no Stripe.

## O que dizer no relatório final (sem prometer 100%)

- Corrigido: gabaritos errados (42 e um caso PC-PB), 55 questões da PC-MA que faltavam,
  comentários reescritos, fórmula da discursiva (um erro introduzido e corrigido antes de
  publicar), nomes de banca em exemplos autorais, afirmações de frequência, macetes enganosos,
  súmulas e artigos citados errado, regra da Lei 13.060 sobre veículo, notas de lei antiga.
- Fica: gabaritos definitivos de 2026 da SEAP-MA e de investigador PC-MA não publicados (usado o
  preliminar); questão 16 de delegado PC-MA com gabarito oficial discutível (explicado);
  carreiras em "modelo de referência"; editais inacessíveis (IDECAN, PMESP); normas não
  conferidas porque o Planalto recusou; compilações não oficiais das Leis MA 8.508/2006 e
  6.513/1995; alternativa correta ainda é a mais longa em cerca de 43% dos casos; muitas
  decisões citadas em comentários não foram conferidas uma a uma; nem todo o acervo foi lido.
- Melhoria opcional: cerca de 385 aulas com 10 a 14 questões (o mínimo é 10).
