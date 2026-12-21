#!/usr/bin/env bash
# Renderiza todas as peças de divulgação em out/.
# Uso: ./renderizar.sh [imagens|videos|tudo]   (padrão: tudo)
# Defina CHROME=/caminho/do/chrome para usar um navegador já instalado.
set -euo pipefail
cd "$(dirname "$0")"
ALVO="${1:-tudo}"
NAV=()
if [ -n "${CHROME:-}" ]; then NAV=(--browser-executable="$CHROME"); fi

npx remotion bundle --out-dir=build >/dev/null
mkdir -p out/imagens out/videos

if [ "$ALVO" = "imagens" ] || [ "$ALVO" = "tudo" ]; then
  for par in Carrossel1:carrossel-1 Carrossel2:carrossel-2 Carrossel3:carrossel-3 Carrossel4:carrossel-4 \
             Carrossel5:carrossel-5 Feed:feed-1080 Story:story-1080x1920 Banner:banner-1200x628; do
    npx remotion still build "${par%%:*}" "out/imagens/${par##*:}.png" "${NAV[@]}"
  done
fi

if [ "$ALVO" = "videos" ] || [ "$ALVO" = "tudo" ]; then
  for par in Apresentacao:apresentacao-16x9 Reels:reels-9x16 UgcSimulado:ugc-simulado-9x16 \
             UgcTeoria:ugc-teoria-9x16 UgcQuestoes:ugc-questoes-9x16; do
    npx remotion render build "${par%%:*}" "out/videos/${par##*:}.mp4" --codec=h264 --crf=18 "${NAV[@]}"
  done
fi
echo "Pronto: $(pwd)/out"
