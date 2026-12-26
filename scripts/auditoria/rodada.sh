#!/bin/bash
# Gera uma rodada de amostra para leitura humana/IA.
# Uso (na raiz do projeto): bash scripts/auditoria/rodada.sh 47 1010 2020 3030
set -e
O="${TMPDIR:-/tmp}/auditoria/r$1"; mkdir -p "$O"
SEED=$2 N=120 O="$O/t.txt" node --import tsx scripts/auditoria/amostra-questoes.ts
S="$O" SEED=$3 node --import tsx scripts/auditoria/amostra-conteudo.ts
SEED=$4 O="$O/j.txt" node --import tsx scripts/auditoria/amostra-justificativas.ts
cd "$O"; for f in t r4f r4o r4a r4d j; do split -C 27000 -d "$f.txt" "${f}_"; done
ls "$O"/*_*
