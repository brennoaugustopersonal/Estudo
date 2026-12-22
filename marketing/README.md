# Material de divulgação do MetaConcursos

| Pasta / arquivo | O que é |
|---|---|
| `roteiros-ugc.md` | Briefing para criadores, o que pode e o que não pode ser dito, roteiros, textos de post e checklist |
| `video/` | Projeto Remotion que gera todos os vídeos e imagens a partir de telas reais do app |
| `video/public/capturas/` | Capturas do app (claro/escuro, computador/celular) feitas numa conta de demonstração |
| `video/public/gravacoes/mobile-escuro.mp4` | Gravação de tela do app no celular, usada nos vídeos UGC |
| `video/out/` | Arquivos renderizados (não vão para o Git; gere com o script abaixo) |

## Gerar os arquivos

```bash
cd marketing/video
npm install
./renderizar.sh          # tudo
./renderizar.sh imagens  # só as imagens
./renderizar.sh videos   # só os vídeos
```

Para ver e editar no navegador (textos, tempos, posições):

```bash
cd marketing/video
npx remotion studio
```

Os textos de chamada e o endereço (`chamada` e `endereco`) são propriedades de cada composição em `src/Root.tsx`.
Hoje estão como "Link na bio" ou "Link na descrição". Troque pelo domínio ou @perfil oficial antes de publicar.

## Observações

- **Dados de demonstração.** As telas vieram de uma conta de demonstração criada num ambiente local de testes. O histórico do painel (questões, acerto, tempo) foi gerado para a captura e não representa resultado de aluno. As cenas do painel trazem a nota "Números de uma conta de demonstração".
- **Números citados** (151 carreiras, 16.287 questões, 203 tópicos, 182 discursivas) foram lidos da base do app com `scripts/auditoria-conteudo.ts`. Atualize `video/src/tema.ts` se a base mudar.
- **Sem áudio.** Adicione música com licença comercial (biblioteca do Reels/TikTok ou banco pago) na hora de publicar.
- **Licença do Remotion.** Uso gratuito para pessoa física e empresas com até 3 funcionários. Acima disso é preciso a licença de empresa (remotion.dev/license).
- **Fonte.** Plus Jakarta Sans, licença SIL Open Font License, incluída em `video/public/fontes/`.
