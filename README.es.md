<p align="center"><img src="assets/demo.gif" alt="ARA 1709 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 1709 logo" width="120"></p>

# ARA 1709 — Laboratorio de Brazada en Natación

**Ritmo, conteo de brazadas, SWOLF y plan de ejercicios por serie — en tu calle, solo en tu máquina.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara1709/actions/workflows/ci.yml/badge.svg)

## Qué hace

ARA 1709 analiza series de natación (distancia, tiempo, brazadas por largo, tamaño de la piscina) en ritmo por 100 m, SWOLF (segundos + brazadas por largo), distancia por brazada y frecuencia de brazada, puntúa la eficiencia y sugiere ejercicios acordes a lo que muestran los números.

- Ritmo/100 m, SWOLF, distancia por brazada y frecuencia por serie
- Nota de eficiencia y sugerencias de ejercicios (catch-up, fingertip drag, pull buoy…)
- Interfaz líneas de calle de piscina, trilingüe EN (por defecto) / PT / ES con preferencia guardada
- CLI + API JSON local, demo determinista sin conexión, gráfico SVG del propio código

## Interfaz

![ARA 1709](assets/print.png)

## Gráfico generado por el propio código

![chart](assets/grafico.svg)

## Cómo ejecutarlo

Sin dependencias externas. Solo biblioteca estándar. (TypeScript on Node 22+ type stripping, zero dependencies)

```bash
./bin/ara1709 demo
./bin/ara1709 analyze exemplo/series.json
./bin/ara1709 grafico assets/grafico.svg
./bin/ara1709 serve   # http://127.0.0.1:17090
make check
```

## Demo determinista

```text
ARA 1709 — Swimming Stroke Lab (demo, 2026-12-18)
- Warm-up      400 m  pace 1:40/100m  SWOLF 46.0  DPS 1.20 m  rate 50 spm  score 84  drills fingertip_drag
- Technique    200 m  pace 1:45/100m  SWOLF 44.3  DPS 1.40 m  rate 41 spm  score 86  drills build_pace, keep_rhythm
- Fast 100s    100 m  pace 1:22/100m  SWOLF 40.5  DPS 1.30 m  rate 59 spm  score 90  drills fingertip_drag
best SWOLF Fast 100s · mean pace 1:39/100m · total 700 m · 3 sets
```

## Ejemplo de entrada

Mira [`exemplo/`](exemplo/) — datos ficticios y fijos (fecha de referencia 2026-12-18), totalmente sin conexión. Entrada: `{"sets":[{"name":"Warm-up","distance_m":400,"time_s":400,"strokes_per_length":21,"pool_m":25}]}`.

## API local

| Método | Ruta | Descripción |
|---|---|---|
| GET | `/api/health` | `{"ok":true,"agente":"ara1709","porta":17090}` |
| GET | `/api/demo` | series de la demo determinista analizadas |
| POST | `/api/analyze` | analiza series de natación `{"sets":[...]}` |

## Pruebas

```bash
make test
make check   # tests + chart byte-for-byte diff + demo + example
```

## Privacidad

Funciona solo en `127.0.0.1`, sin conexión, sin telemetría, sin CDN y sin nube. Tus datos nunca salen de tu máquina. La interfaz es trilingüe (EN por defecto, PT, ES) con la preferencia guardada en `localStorage`.

## Límites honestos

Cuaderno local de entrenamiento sobre números que cronometras tú; las comparaciones de SWOLF solo tienen sentido en la misma piscina. No sustituye a un entrenador de natación, la supervisión de socorristas ni la orientación médica — nunca nades solo en aguas abiertas y respeta las normas de la piscina.

## Licencia

MIT © 2026 allyxzs. Mira [LICENSE](LICENSE).
