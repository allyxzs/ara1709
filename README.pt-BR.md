<p align="center"><img src="assets/demo.gif" alt="ARA 1709 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 1709 logo" width="120"></p>

# ARA 1709 — Laboratório de Braçada na Natação

**Ritmo, contagem de braçadas, SWOLF e plano de educativos por série — na sua raia, só na sua máquina.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara1709/actions/workflows/ci.yml/badge.svg)

## O que faz

O ARA 1709 analisa séries de natação (distância, tempo, braçadas por piscina, tamanho da piscina) em ritmo por 100 m, SWOLF (segundos + braçadas por piscina), distância por braçada e frequência de braçada, pontua a eficiência e sugere educativos combinados com o que os números mostram.

- Ritmo/100 m, SWOLF, distância por braçada e frequência por série
- Nota de eficiência e sugestões de educativos (catch-up, fingertip drag, pull buoy…)
- Interface linhas de raia da piscina, trilíngue EN (padrão) / PT / ES com preferência salva
- CLI + API JSON local, demo determinística offline, gráfico SVG do próprio código

## Interface

![ARA 1709](assets/print.png)

## Gráfico gerado pelo próprio código

![chart](assets/grafico.svg)

## Como rodar

Sem dependências externas. Só biblioteca padrão. (TypeScript on Node 22+ type stripping, zero dependencies)

```bash
./bin/ara1709 demo
./bin/ara1709 analyze exemplo/series.json
./bin/ara1709 grafico assets/grafico.svg
./bin/ara1709 serve   # http://127.0.0.1:17090
make check
```

## Demo determinística

```text
ARA 1709 — Swimming Stroke Lab (demo, 2026-12-18)
- Warm-up      400 m  pace 1:40/100m  SWOLF 46.0  DPS 1.20 m  rate 50 spm  score 84  drills fingertip_drag
- Technique    200 m  pace 1:45/100m  SWOLF 44.3  DPS 1.40 m  rate 41 spm  score 86  drills build_pace, keep_rhythm
- Fast 100s    100 m  pace 1:22/100m  SWOLF 40.5  DPS 1.30 m  rate 59 spm  score 90  drills fingertip_drag
best SWOLF Fast 100s · mean pace 1:39/100m · total 700 m · 3 sets
```

## Exemplo de entrada

Veja [`exemplo/`](exemplo/) — dados fictícios e fixos (data de referência 2026-12-18), totalmente offline. Entrada: `{"sets":[{"name":"Warm-up","distance_m":400,"time_s":400,"strokes_per_length":21,"pool_m":25}]}`.

## API local

| Método | Rota | Descrição |
|---|---|---|
| GET | `/api/health` | `{"ok":true,"agente":"ara1709","porta":17090}` |
| GET | `/api/demo` | séries da demo determinística analisadas |
| POST | `/api/analyze` | analisa séries de natação `{"sets":[...]}` |

## Testes

```bash
make test
make check   # tests + chart byte-for-byte diff + demo + example
```

## Privacidade

Roda só em `127.0.0.1`, offline, sem telemetria, sem CDN e sem nuvem. Seus dados nunca saem da sua máquina. A interface é trilíngue (EN padrão, PT, ES) com a preferência salva em `localStorage`.

## Limites honestos

Caderno local de treino sobre números que você mesmo cronometra; comparações de SWOLF só fazem sentido na mesma piscina. Não substitui técnico de natação, supervisão de salva-vidas nem orientação médica — nunca nade sozinho em águas abertas e respeite as regras da piscina.

## Licença

MIT © 2026 allyxzs. Veja [LICENSE](LICENSE).
