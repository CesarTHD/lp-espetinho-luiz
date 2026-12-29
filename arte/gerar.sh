#!/usr/bin/env bash
# Regera todas as artes: 6 processos por vez; o hero depende dos espetinhos.
cd "$(dirname "$0")/.." || exit 1
export OPENBLAS_NUM_THREADS=1
printf '%s\n' carne-pimentao carne kafta-queijo medalhao-frango file-frango coracao sambiquira lombo-barbecue medalhao-porco linguica queijo-coalho molhos brasa |
  xargs -P 6 -I{} python arte/render.py {} && python arte/render.py hero
