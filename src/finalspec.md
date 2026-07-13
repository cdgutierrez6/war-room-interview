# SPEC FINAL — War Room / "OP-11 // THE READINESS CONSOLE"

> Entregable de dirección de arte + tokens + starter CSS. Decidido, no exploratorio. Español con términos técnicos en inglés.

---

## 1. Dirección elegida

**HÍBRIDO: `instrument` como esqueleto + una decisión display editorial injertada.**
**Nombre: `OP-11 // READINESS CONSOLE` — "an engraved instrument bench".**

**Tesis (2 líneas):** La sala de entrevista es un sistema, así que la herramienta NO es una web: es el *control plane calibrado* que el candidato va a operar — hairline modular grid, telemetría mono, un único fósforo "ON", medidor de readiness e state-graph vivos. Sobre esa precisión fría se injerta **UNA cara grabada en serif de altísimo contraste (Fraunces)** para el masthead, los folios §01–§11 y el numeral gigante de readiness: la tensión "instrumento de banco + placa grabada" es lo memorable y premium.

**Por qué gana (sobre las otras 3 y sobre el intento rechazado):**
- **Mapea 1:1 con el rol.** Un AI Agent Engineer construye sistemas que se observan por dashboards, traces, evals y token-meters. La consola *es* el control plane → identidad de rol + confianza de war-room que el hero-párrafo-en-caja jamás dio.
- **Densidad-como-belleza (Bloomberg/TE).** 156 flashcards + 11 dominios + gap-tables NO pelean con la estética: SON la estética. El intento rechazado los escondía en cards oscuras redondeadas. Aquí la densidad es el lujo.
- **Bate el slop en cada eje juzgado feo:** zinc+naranja → base **tintada petróleo/enamel** con fósforo único; Segoe UI → **Plex Mono + Fraunces grabada** (la decisión tipográfica fuerte que `instrument` puro no tenía); emoji → **set de iconos de línea grabados**; hero-muro → **medidor + state-graph canvas punchy**; cards redondeadas dark-SaaS → **módulos casi-cuadrados con crop-ticks L** y elevación en capas; sombra plana → grano feTurbulence + hairlines + capas.
- **Por qué NO las otras:** `editorial-luxe` es bellísima pero el broadsheet respira "calma de periódico", no "war-room", y el cinabrio roza AA; `kinetic` con duotono lime+magenta + canvas siempre corriendo deriva a "gamer" y distrae en estudio diario; `brutalist-edit` es fuerte pero el mega-índice Fraunces gigante come pantalla que 156 cards necesitan. `instrument` ganaba en usabilidad pero era mono-monótono y su DSEG7 es gimmick. **El híbrido toma el esqueleto ganador de `instrument`, le roba la ÚNICA gran decisión que le faltaba (la cara serif grabada de la familia editorial) y mata el DSEG7** → el numeral de readiness va en Fraunces tabular: más tasteful, más premium, más coherente con "placa grabada".

**Riesgo estético asumido a propósito:** serif haute (Fraunces) rotulando un instrumento de fósforo. Se contiene: el serif es *solo* la cara grabada (masthead, folios, numeral); todo lo vivo/denso es mono; el fósforo es escaso.

---

## 2. Tokens finales

```css
:root {
  /* ── NEUTROS TINTADOS — DARK (default: la consola de noche) ── */
  --ink:        #0E1417;  /* page — grafito frío subtono teal, NUNCA #000 */
  --panel:      #141D21;  /* módulo / cara de instrumento — elevación 1 */
  --panel-2:    #18242A;  /* superficie activa / celda de barra — elevación 2 */
  --hair:       #2A363B;  /* rejilla, bordes, reglas de tabla */
  --hair-hot:   #3A4A50;  /* borde "energizado" en hover/focus */
  --text:       #D7E0E0;  /* texto primario */
  --dim:        #7C8B8E;  /* secundario / labels mono */
  --faint:      #566468;  /* metadatos terciarios / micro-etiquetas */

  /* ── ACENTO ÚNICO SATURADO — Phosphor (lámpara "ON" / GO / pass) ── */
  --accent:     #C6F135;  /* fills, medidor, foco, nav activo, iconos header */
  --accent-ink: #0C1400;  /* texto SOBRE fill fósforo (siempre tinta oscura) */
  --accent-line:#C6F135;  /* dark: el fósforo sirve como línea sobre ink */

  /* ── SEMÁNTICOS (evals/status — nunca decorativos, siempre + label/forma) ── */
  --ok:      #43C9B0;   /* teal coolant */
  --warn:    #F5A623;   /* ámbar */
  --danger:  #FF5B49;   /* rojo fault */
  --info:    #5B93A8;   /* prussian — REEMPLAZA al cyan prohibido */
  --brass:   #A9884E;   /* SOLO hairline del instrumento de readiness */

  /* ── ELEVACIÓN EN CAPAS (highlight hairline arriba + sombra ambiental, no plana) ── */
  --elev-1: 0 1px 0 0 color-mix(in srgb, var(--text) 6%, transparent) inset,
            0 8px 24px -16px rgba(0,0,0,.7);
  --elev-2: 0 1px 0 0 color-mix(in srgb, var(--text) 9%, transparent) inset,
            0 14px 40px -20px rgba(0,0,0,.85);
  --focus:  0 0 0 2px var(--ink), 0 0 0 4px var(--accent); /* anillo fósforo con offset */

  /* ── RADIOS (casi cuadrado — anti todo-redondeado; la esquina la marca el crop-tick) ── */
  --r-0: 0px;
  --r-1: 2px;   /* chips, inputs, módulos */
  --r-2: 4px;   /* MÁXIMO permitido */

  /* ── GRADIENTES DE MARCA derivados de tokens ── */
  --grad-face:   linear-gradient(180deg, var(--panel-2), var(--panel));           /* cara de módulo */
  --grad-signal: linear-gradient(180deg,
                   color-mix(in srgb, var(--accent) 14%, var(--panel)),
                   var(--panel));                                                  /* módulo "activo/live" */
  --glow-phos:   0 0 14px color-mix(in srgb, var(--accent) 42%, transparent);     /* glow del token/numeral */
  --grid-hair:   repeating-linear-gradient(90deg, var(--hair) 0 1px, transparent 1px 64px); /* papel milimétrico */

  /* ── GRANO (data-URI, aplicar solo en backdrop/paneles, nunca bajo texto) ── */
  --grain: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
  --grain-opacity: .055;

  color-scheme: dark;
}

/* ── LIGHT (modo día — enamel/paper cálido, NO #fff) ── */
:root[data-theme="light"] {
  --ink:        #E9E4D8;  /* off-white cálido esmaltado */
  --panel:      #F1ECE0;
  --panel-2:    #F7F3EA;
  --hair:       #CFC7B6;
  --hair-hot:   #B9B09C;
  --text:       #181D1A;
  --dim:        #5C635C;
  --faint:      #8B8676;

  --accent:     #C6F135;  /* el lime SOLO como FILL con --accent-ink encima */
  --accent-ink: #0C1400;
  --accent-line:#5C7A00;  /* olive — para TEXTO/LINKS en claro (pasa AA) */

  --ok:      #2E7D5B;
  --warn:    #B57611;
  --danger:  #C0392B;
  --info:    #345B6B;
  --brass:   #8A6B34;

  --elev-1: 0 1px 0 0 rgba(255,255,255,.6) inset, 0 8px 22px -16px rgba(60,45,20,.35);
  --elev-2: 0 1px 0 0 rgba(255,255,255,.7) inset, 0 14px 36px -20px rgba(60,45,20,.45);
  --focus:  0 0 0 2px var(--ink), 0 0 0 4px var(--accent-line);
  --grain-opacity: .045;
  color-scheme: light;
}

/* Fallback a preferencia del SO cuando no hay data-theme explícito */
@media (prefers-color-scheme: light) {
  :root:not([data-theme="dark"]) { /* mismos overrides que [data-theme=light] */ }
}
```

> **Regla dura de acento:** `--accent` (fósforo) **jamás** es color de texto de cuerpo. Solo fill, borde, LED, icono de header, relleno de medidor. Texto siempre en `--text`/`--dim`. En light, texto/links de acento usan `--accent-line` (olive). Zonas del readiness (0-50 danger / 50-75 warn / 75-100 accent) **siempre** con label + forma, nunca solo color; `aria-label` numérico plano.

---

## 3. Tipografía

**Decisión: DOS embebidas load-bearing + prosa en stack de sistema.** Se elimina DSEG7 (gimmick) — el numeral de readiness va en Fraunces tabular.

### Familias

1. **DISPLAY (embebida, la identidad):** **Fraunces** — variable, SIL OFL.
   - **De dónde:** repo oficial `github.com/undercasetype/Fraunces` (o Google Fonts). Descargar el TTF variable.
   - **Cómo embeber (self-contained):** instancia estática grabada con `pyftsubset`:
     ```
     pyftsubset Fraunces.ttf --output-file=fraunces-face.woff2 --flavor=woff2 \
       --unicodes=U+0020-007E,U+2013,U+2014,U+2018-201D,U+00B0,U+00A9 \
       --instance=opsz=72:wght=560:SOFT=0:WONK=1
     ```
     → base64 → `@font-face { src: url("data:font/woff2;base64,…") }`. Subset ~30–40KB. **Solo carga masthead, folios §, H2 y numeral** — el cuerpo NO depende del embed (fallback serif inmediato).
   - **Axes:** `opsz` alto + `wght 560` + `SOFT 0` + `WONK 1` → carácter editorial real (no Playfair genérico).
   - **Stack:** `"Fraunces", "Fraunces Fallback", Georgia, "Times New Roman", serif`

2. **MONO backbone (embebida recomendada, la voz de telemetría):** **IBM Plex Mono** — SIL OFL.
   - **De dónde:** `github.com/IBM/plex`. Embeber **Regular (400) + Medium (500)**, subset latin (`U+0020-007E` + °·⌘⏎↑↓). Es load-bearing: labels, códigos de sección, tabular-nums, chips, headers de tabla, kbd, token-counts, reloj, command palette.
   - **Tradeoff honesto:** en Windows de Cristian, el fallback `"Cascadia Code"/Consolas` da carácter con cero descarga. Si el presupuesto de base64 aprieta, es **aceptable NO embeber Plex Mono** y confiar en el stack — pero para consistencia cross-device (móvil, compartir) recomiendo embeberlo.
   - **Stack:** `"IBM Plex Mono", ui-monospace, "Cascadia Code", "SF Mono", Menlo, Consolas, monospace`

3. **PROSA (NO embebida, stack de sistema humanista):** **IBM Plex Sans** con fallback de sistema. Reserva la lectura larga (156 respuestas + prosa) a un sans humanista legible; nunca en Fraunces ni mono.
   - **Stack:** `"IBM Plex Sans", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`

### Escala (con clamp + `container-type: inline-size` para escalar el display con `cqw`)

```css
:root {
  --font-display: "Fraunces","Fraunces Fallback",Georgia,"Times New Roman",serif;
  --font-mono:    "IBM Plex Mono",ui-monospace,"Cascadia Code","SF Mono",Menlo,Consolas,monospace;
  --font-sans:    "IBM Plex Sans",ui-sans-serif,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;

  --fs-micro:   .68rem;                               /* labels mono UPPERCASE */
  --fs-small:   .8125rem;                             /* meta, chips */
  --fs-body:    clamp(.95rem, .9rem + .25vw, 1.0625rem); /* 15–17px prosa */
  --fs-h3:      1.15rem;                              /* header de módulo */
  --fs-h2:      clamp(1.5rem, 1.15rem + 1.5vw, 2.15rem); /* H2 sección (Fraunces) */
  --fs-display: clamp(2.6rem, 1.6rem + 5.4cqw, 5.2rem);  /* masthead hero (Fraunces) */
  --fs-numeral: clamp(3rem, 2rem + 6cqw, 6rem);          /* readiness (Fraunces tabular) */

  --tr-display: -.02em;   /* apretado, drama de placa */
  --tr-label:   .16em;    /* mono small-caps anchos */
  --lh-tight:   1.02;     /* display */
  --lh-body:    1.6;      /* prosa cómoda en 156 cards */
}
/* Numerales SIEMPRE tabulares en readiness/tablas/counts */
.tabular { font-variant-numeric: tabular-nums; }
```

**Reglas:** display Fraunces `wght 560`, uppercase NO (respeta el old-style); labels mono uppercase `+.16em`; cuerpo Plex Sans 15–17px / `lh 1.6` / **measure ≤66ch**. Tracking negativo solo en display; el mono va abierto.

---

## 4. Layout

**Consola de operador, no landing centrada.** Tres zonas fijas + stage modular.

```
┌─────────────────────────────────────────────────────────────┐
│ STATUS STRIP  OP-11 // READINESS CONSOLE · SEC 04 EVALS · ⧗ · ⌘K │  fijo, mono
├──────────┬──────────────────────────────────────────────────┤
│ RAIL     │  STAGE — modular hairline grid, bento ASIMÉTRICO   │
│ 01 …     │  ┌───────────────┬──────────────┐                 │
│ 02 …     │  │ READINESS (2c) │ AGENT GRAPH  │  ← signature    │
│ 03 …●    │  ├───────────────┴──────────────┤                 │
│ …        │  │ GAP TABLE (full-bleed)        │                 │
│ 11 …     │  ├──────────┬──────────┬─────────┤                 │
│ ▓ready   │  │ DRILL    │ DRILL    │ ENGLISH │  ← columnas     │
└──────────┴──┴──────────┴──────────┴─────────┴─────────────────┘
```

- **(a) STATUS STRIP superior** (`position: sticky; top:0`): código `OP-11 // READINESS CONSOLE`, breadcrumb de sección, reloj mono en vivo (tabular), dot LIVE, `⌘K`. Gradiente `--grad-face`, borde inferior hairline.
- **(b) RAIL izquierdo persistente** (~240px): los 11 dominios como filas `[índice 2 díg · dim] [nombre mono] [tick readiness der]`. Activo = **barra fósforo 2px izquierda** + label brillante + tinte. Hover = hairline energizado. Abajo: mini-readiness vertical.
- **(c) STAGE = rejilla MODULAR de hairlines visibles** (`--grid-hair` + grano sutil), **CSS Grid asimétrico**: módulos de distinto peso (`grid-template-columns: 1.5fr .95fr`, readiness 2-col, roadmap franja ancha, gap-tables full-bleed, drills en 2–3 col). Separación por `gap: 1px` sobre fondo hairline (las divisiones se dibujan solas) + **crop-ticks L** en las 4 esquinas de cada módulo (marcas de registro, no redondeo). Radios 0–2px.
- **Gutter rail derecho** delgado opcional con tick-marks/índice de sección (drop en <1100px).

**Móvil (`container-type: inline-size` en el shell):**
- Rail → **bottom tab-bar** fija (targets ≥44px, íconos + índice), sheet deslizante para los 11 dominios completos.
- Status strip compacta a header de instrumento (oculta breadcrumb verboso, deja código + reloj + ⌘K).
- Módulos apilan a 1 columna **manteniendo hairlines + crop-ticks**.
- Tablas dentro de `overflow-x:auto` con primera columna `position:sticky` + sombra de affordance.
- Display escala con `cqw`; el masthead Fraunces nunca degrada a UI de sistema.
- Micro-etiquetas verbosas se ocultan dejando los códigos.

---

## 5. Signature moment

**DOS instrumentos canvas acoplados en el hero — ambos del mundo de agentes, ambos FUNCIONALES, unidos por "inked-node progress".**

### 5.1 READINESS INSTRUMENT (el que se mira a diario)
Dial de banco dibujado en `<canvas>` (no SVG a mano, por la restricción):
- **Arco segmentado** de 40 ticks, 270° con gap de 90° abajo (`a0 = .75π → a1 = 2.25π`).
- **Zonas por color + forma:** 0-50 `--danger`, 50-75 `--warn`, 75-100 `--accent`. Tick "on" = grueso 2.4px opacidad 1; "off" = 1.4px opacidad .6 en `--hair`.
- **Aguja** que apunta al valor; hub `--text`; hairline de escala en `--brass`.
- **Numeral gigante centrado en Fraunces tabular** (`--fs-numeral`) con `--glow-phos`, `%READY` en mono debajo.
- **Sub-scores VU-meters** lineales (RETRIEVAL / EVALS / TOKENS) con escala de ticks.
- **CALIBRATION SWEEP** al cargar: aguja + numeral barren `0 → valor` con ease-out `1 - (1-t)³` en ~900ms, **one-shot** (excepción deliberada de instrumento). `prefers-reduced-motion` → aparece instantáneo en el valor final.

**Algoritmo (pseudocódigo):**
```
fit(canvas, w, h): dpr=min(devicePixelRatio,2); canvas.width=w*dpr;… ctx.setTransform(dpr,0,0,dpr,0,0)
gauge(val):
  clear; cx=w/2; cy=h*.66; r=66; N=40
  for i in 0..N-1: t=i/(N-1); a=a0+(a1-a0)*t; on = t<=val/100
      draw radial tick [r-7 → r] con color = on ? zone(t*100) : --hair
  na = a0+(a1-a0)*(val/100); draw needle cx,cy → (cx+cos(na)(r-12), …)
  draw hub arc r=3.2
  numeralEl.textContent = round(val); numeralEl.style.color = zone(val)
boot: RM ? gauge(TARGET) : rAF loop gauge(TARGET*ease(min((ts-s)/900,1)))
```

### 5.2 LIVE AGENT STATE-GRAPH + INKED PROGRESS (el momento memorable propio del rol)
Franja canvas bajo el titular que **corre un grafo LangGraph** `STA→PLN→RET→TOOL→REF→END` con arista de loop `REF→PLN`:
- Nodos como cuadrados hairline (`--panel-2` fill, `--hair-hot` stroke); aristas hairline con **arrowheads**; labels mono como pies de figura.
- **Token fósforo con glow** viaja por el `path[]` paso a paso (`ctx.shadowBlur=12`); el **nodo activo se ilumina** en `--accent`.
- **El giro (de `editorial-luxe`):** cada dominio que estudias **"entinta" su nodo** (hollow → relleno fósforo). El grafo se **compone físicamente** a medida que te preparas → readout mono `"loop 03 · 2/5 inked · ctx 1.2k/200k"`. El mismo motor se reusa en modo drill: el token salta al nodo del dominio de la card actual.
- Loop continuo pero barato (≤11 elementos, sin sombras DOM). `prefers-reduced-motion` → **grafo estático bello** (token estacionado en el nodo activo, nodos inked fijos). **Pausar el loop cuando el modo drill está activo** (además del gate a11y) para no distraer.

Todo autocontenido en `<canvas>` + script inline sin libs (base directa del `HERO_SNIPPET` de `instrument`, que ya está verificado).

---

## 6. Lenguaje de componentes (CSS conceptual)

**MÓDULO / STAT TILE:** casi cuadrado, borde hairline 1px, **4 crop-ticks L** en esquinas, header `código mono + título` separado por hairline, `--grad-face`, `box-shadow: var(--elev-1)`. Activo/live → `--grad-signal` + `border-top: 1px var(--accent)`.

**HERO (punchy, NO muro):** grid `1.5fr .95fr`. Izquierda: eyebrow mono fósforo, **H1 Fraunces 2 líneas** (`Run the loop / before it runs you.`, `<em>` en fósforo), sub ≤44ch, 3 stat-tiles (`156 Cards · 11 Domains · 07 Drills/day`), franja canvas del state-graph. Derecha: readiness instrument + VU-meters. Cero párrafo volcado.

**NAV-ITEM (rail):**
```css
.nav-item{display:grid;grid-template-columns:auto 1fr auto;gap:10px;align-items:center;
  padding:9px 14px;font-family:var(--font-mono);font-size:var(--fs-small);color:var(--dim);
  text-transform:uppercase;letter-spacing:.06em;border-left:2px solid transparent;
  transition:color .14s ease-out,border-color .14s ease-out,background .14s ease-out}
.nav-item .idx{color:var(--faint)} .nav-item .tick{color:var(--dim);font-variant-numeric:tabular-nums}
.nav-item:hover{color:var(--text);background:color-mix(in srgb,var(--accent) 5%,transparent);border-color:var(--hair-hot)}
.nav-item[aria-current="true"]{color:var(--text);border-color:var(--accent);
  background:linear-gradient(90deg,color-mix(in srgb,var(--accent) 10%,transparent),transparent)}
.nav-item:focus-visible{outline:none;box-shadow:var(--focus)}
```

**FLASHCARD Q&A (front/back, flip 3D):**
```css
.card{perspective:1200px;background:transparent}
.card__inner{position:relative;transition:transform .24s cubic-bezier(.2,.8,.2,1);transform-style:preserve-3d}
.card[data-flipped="true"] .card__inner{transform:rotateY(180deg)}
.card__face{border:1px solid var(--hair);border-radius:var(--r-1);background:var(--grad-face);
  padding:20px;box-shadow:var(--elev-1);backface-visibility:hidden}
.card__back{position:absolute;inset:0;transform:rotateY(180deg)}
.card__tab{font-family:var(--font-mono);font-size:var(--fs-micro);letter-spacing:var(--tr-label);
  text-transform:uppercase;color:var(--faint);display:flex;gap:10px;padding-bottom:10px;
  border-bottom:1px solid var(--hair)}                     /* 07 · RETRIEVAL / Q-114 / ●●○ */
.card__q{font-family:var(--font-sans);font-size:var(--fs-body);line-height:var(--lh-body);margin-top:12px}
.card__a{font-family:var(--font-sans);font-size:var(--fs-body);line-height:var(--lh-body)}
.card__a .term{font-family:var(--font-mono);color:var(--accent-line);
  background:color-mix(in srgb,var(--accent) 8%,transparent);padding:.05em .4em;border-radius:var(--r-1)}
.card__hint{font-family:var(--font-mono);font-size:var(--fs-micro);color:var(--dim)} /* REVEAL ⏎ */
@media (prefers-reduced-motion:reduce){.card__inner{transition:none}
  .card[data-flipped="true"] .card__inner{transform:none}
  .card[data-flipped="true"] .card__front{display:none}} /* crossfade/corte */
```
Confidence en back: segmented `AGAIN / HARD / KNOWN` como keycaps mono.

**TABLA (gap analysis) — grado Bloomberg:**
```css
.gap-table{width:100%;border-collapse:collapse;font-variant-numeric:tabular-nums}
.gap-table th{font-family:var(--font-mono);font-size:var(--fs-micro);letter-spacing:var(--tr-label);
  text-transform:uppercase;color:var(--dim);text-align:right;padding:8px 12px;
  border-top:1px solid var(--text);border-bottom:1px solid var(--text)} /* doble regla bracketeando */
.gap-table th:first-child,.gap-table td:first-child{text-align:left;position:sticky;left:0;background:var(--panel)}
.gap-table td{padding:9px 12px;text-align:right;border-bottom:1px solid var(--hair);font-family:var(--font-mono);font-size:var(--fs-small)}
.gap-table tr:nth-child(2n) td{background:color-mix(in srgb,var(--text) 2.5%,transparent)} /* zebra por tinte */
.gap-status{display:inline-flex;gap:6px;align-items:center}          /* punto + label, nunca solo color */
.gap-status.ok::before   {content:"";width:6px;height:6px;background:var(--ok)}
.gap-status.warn::before {content:"";width:6px;height:6px;background:var(--warn)}
.gap-status.crit::before {content:"";width:6px;height:6px;background:var(--danger)}
/* móvil: envolver en <div style="overflow-x:auto"> */
```

**CHIP (término) — token de terminal, NO pill:**
```css
.chip{display:inline-flex;align-items:center;gap:6px;font-family:var(--font-mono);
  font-size:var(--fs-micro);letter-spacing:.06em;text-transform:uppercase;color:var(--dim);
  padding:3px 9px;border:1px solid var(--hair);border-radius:var(--r-1);background:transparent}
.chip::before{content:"·";color:var(--accent-line)}
.chip:hover{border-color:var(--hair-hot);color:var(--text)}
```

**COMMAND PALETTE (⌘K) — consola de despacho:**
```css
.cmd{position:fixed;inset:0;display:grid;place-items:start center;padding-top:14vh;z-index:50;
  background:color-mix(in srgb,var(--ink) 72%,transparent);backdrop-filter:blur(2px)}
.cmd__sheet{width:min(620px,92vw);background:var(--grad-face);border:1px solid var(--hair-hot);
  border-top:1px solid var(--accent);border-radius:var(--r-2);box-shadow:var(--elev-2);
  animation:cmd-drop .16s ease-out}
.cmd__input{width:100%;background:transparent;border:0;border-bottom:1px solid var(--hair);
  font-family:var(--font-mono);font-size:1rem;color:var(--text);padding:16px 18px;caret-color:var(--accent)}
.cmd__row[aria-selected="true"]{border-left:2px solid var(--accent);
  background:color-mix(in srgb,var(--accent) 10%,transparent)}
.cmd__foot{font-family:var(--font-mono);font-size:var(--fs-micro);color:var(--faint);
  padding:10px 18px;border-top:1px solid var(--hair)}       /* ↑↓ navigate · ⏎ run · esc */
@keyframes cmd-drop{from{opacity:0;transform:translateY(8px) scale(.98)}to{opacity:1;transform:none}}
@media (prefers-reduced-motion:reduce){.cmd__sheet{animation:none}}
```

**READINESS GAUGE:** ver §5.1 — `<div class="gauge"><canvas></canvas><div class="gauge__num">…Fraunces…</div></div>` con VU-meters (`.opc-vu` del snippet base).

**ENGLISH / TTS ("TRANSMISSION"):** frase + línea IPA mono + botón transport (▶/⏸) que dispara `SpeechSynthesis`; waveform canvas que anima al hablar (`speaking` state); selector de voz como segmented control.

---

## 7. Set de iconos de línea

**Estilo:** SVG inline, `viewBox="0 0 24 24"`, `fill:none; stroke:currentColor; stroke-width:1.5; stroke-linecap:square; stroke-linejoin:miter`. Caps cuadrados + joins miter = lenguaje **grabado/lámina técnica** (no iconos redondeados amables). Heredan color del contexto (fósforo en headers). **Identidad primaria de cada dominio = su numeral mono §01–§11**; el glifo es marcador secundario del mundo agentes/grafos/vectores. Reemplazan TODO emoji.

```html
<!-- 01 frameworks / state-graph (LangGraph) -->
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter">
  <circle cx="5" cy="6" r="2.2"/><circle cx="19" cy="6" r="2.2"/><circle cx="12" cy="18" r="2.2"/>
  <path d="M7 6.4H17M6.6 7.8 10.6 15.7M17.4 7.8 13.4 15.7"/></svg>

<!-- 02 RAG / retrieval (query → nearest neighbors) -->
<svg …><circle cx="10" cy="10" r="5.4"/><path d="M13.9 13.9 20 20"/>
  <path d="M10 10 12.8 7.6M10 10 7.1 11.5M10 10 10.8 13.3"/></svg>

<!-- 03 vector DB (cylinder + vector points) -->
<svg …><path d="M5 6.4c0-1.3 3.1-2.4 7-2.4s7 1.1 7 2.4-3.1 2.4-7 2.4-7-1.1-7-2.4Z"/>
  <path d="M5 6.4V17.6c0 1.3 3.1 2.4 7 2.4s7-1.1 7-2.4V6.4"/>
  <circle cx="9" cy="12" r=".7"/><circle cx="12.5" cy="14" r=".7"/><circle cx="15" cy="11" r=".7"/></svg>

<!-- 04 tool use / function calling ( </> code brackets ) -->
<svg …><path d="M8 7 4 12l4 5M16 7l4 5-4 5M13 6.5l-2 11"/></svg>

<!-- 05 memoria (recall spiral) -->
<svg …><path d="M14 12a2 2 0 1 1-2-2 4 4 0 1 1 4 4 6 6 0 1 1-6-6"/></svg>

<!-- 06 deploy / runtime (IC chip + pins) -->
<svg …><rect x="7" y="7" width="10" height="10" rx="1"/><path d="M10 10h4v4h-4z"/>
  <path d="M9 4v3M12 4v3M15 4v3M9 17v3M12 17v3M15 17v3M4 9h3M4 12h3M4 15h3M17 9h3M17 12h3M17 15h3"/></svg>

<!-- 07 costo / token budget ( [ ▮ ▮ ▮ ] ) -->
<svg …><path d="M6 8v8M18 8v8"/>
  <path d="M8.5 10.5h2v3h-2zM11 10.5h2v3h-2zM13.5 10.5h2v3h-2z"/></svg>

<!-- 08 seguridad / guardrails (shield + check) -->
<svg …><path d="M12 3 5 6v5c0 4.4 3 7.4 7 9 4-1.6 7-4.6 7-9V6l-7-3Z"/><path d="M9 12l2 2 4-4"/></svg>

<!-- 09 evals / observability (oscilloscope trace) -->
<svg …><path d="M3.5 14l3-4 3 3 4-6 3 4 3.5-3"/></svg>

<!-- 10 multi-modelo (router → 3 model blocks) -->
<svg …><circle cx="4" cy="12" r="1.4"/><path d="M5.4 12H8M8 12 14 6M8 12H14M8 12 14 18"/>
  <path d="M14 4.5h4v3h-4zM14 10.5h4v3h-4zM14 16.5h4v3h-4z"/></svg>

<!-- 11 builder / local (assemble in frame) -->
<svg …><rect x="4" y="4" width="16" height="16" rx="1"/><path d="M12 8v8M8 12h8"/></svg>

<!-- 12 LLMs locales (nested transformer blocks) -->
<svg …><rect x="4" y="4" width="16" height="16" rx="1"/><rect x="8" y="8" width="8" height="8"/>
  <path d="M11.4 11.4h1.2v1.2h-1.2z"/></svg>
```

---

## 8. Starter CSS (pegable, arranca la implementación)

```css
/* ══════════ OP-11 // READINESS CONSOLE — starter ══════════ */
/* Nota: @font-face de Fraunces + IBM Plex Mono como data-URI base64 van arriba de todo (ver §3). */

/* ── TOKENS ── */
:root{
  --ink:#0E1417;--panel:#141D21;--panel-2:#18242A;--hair:#2A363B;--hair-hot:#3A4A50;
  --text:#D7E0E0;--dim:#7C8B8E;--faint:#566468;
  --accent:#C6F135;--accent-ink:#0C1400;--accent-line:#C6F135;
  --ok:#43C9B0;--warn:#F5A623;--danger:#FF5B49;--info:#5B93A8;--brass:#A9884E;
  --elev-1:0 1px 0 0 color-mix(in srgb,var(--text) 6%,transparent) inset,0 8px 24px -16px rgba(0,0,0,.7);
  --elev-2:0 1px 0 0 color-mix(in srgb,var(--text) 9%,transparent) inset,0 14px 40px -20px rgba(0,0,0,.85);
  --focus:0 0 0 2px var(--ink),0 0 0 4px var(--accent);
  --r-1:2px;--r-2:4px;
  --grad-face:linear-gradient(180deg,var(--panel-2),var(--panel));
  --grad-signal:linear-gradient(180deg,color-mix(in srgb,var(--accent) 14%,var(--panel)),var(--panel));
  --glow-phos:0 0 14px color-mix(in srgb,var(--accent) 42%,transparent);
  --grid-hair:repeating-linear-gradient(90deg,var(--hair) 0 1px,transparent 1px 64px);
  --grain:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
  --grain-opacity:.055;
  --font-display:"Fraunces",Georgia,"Times New Roman",serif;
  --font-mono:"IBM Plex Mono",ui-monospace,"Cascadia Code","SF Mono",Menlo,Consolas,monospace;
  --font-sans:"IBM Plex Sans",ui-sans-serif,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;
  --fs-micro:.68rem;--fs-small:.8125rem;--fs-body:clamp(.95rem,.9rem + .25vw,1.0625rem);
  --fs-h2:clamp(1.5rem,1.15rem + 1.5vw,2.15rem);
  --fs-display:clamp(2.6rem,1.6rem + 5.4cqw,5.2rem);--fs-numeral:clamp(3rem,2rem + 6cqw,6rem);
  --tr-label:.16em;color-scheme:dark;
}
:root[data-theme="light"]{
  --ink:#E9E4D8;--panel:#F1ECE0;--panel-2:#F7F3EA;--hair:#CFC7B6;--hair-hot:#B9B09C;
  --text:#181D1A;--dim:#5C635C;--faint:#8B8676;--accent-line:#5C7A00;
  --ok:#2E7D5B;--warn:#B57611;--danger:#C0392B;--info:#345B6B;--brass:#8A6B34;
  --elev-1:0 1px 0 0 rgba(255,255,255,.6) inset,0 8px 22px -16px rgba(60,45,20,.35);
  --elev-2:0 1px 0 0 rgba(255,255,255,.7) inset,0 14px 36px -20px rgba(60,45,20,.45);
  --focus:0 0 0 2px var(--ink),0 0 0 4px var(--accent-line);--grain-opacity:.045;color-scheme:light;
}

/* ── RESET MÍNIMO ── */
*{box-sizing:border-box;margin:0}
html{-webkit-text-size-adjust:100%}
body{background:var(--ink);color:var(--text);font-family:var(--font-sans);
  font-size:var(--fs-body);line-height:1.6;-webkit-font-smoothing:antialiased;
  container-type:inline-size;position:relative}
body::before{content:"";position:fixed;inset:0;z-index:0;pointer-events:none;
  background-image:var(--grain);background-size:120px 120px;opacity:var(--grain-opacity)}
img{max-width:100%;display:block}
button{font:inherit;color:inherit;background:none;border:0;cursor:pointer}
:focus-visible{outline:none;box-shadow:var(--focus)}

/* ── TIPOGRAFÍA ── */
.display{font-family:var(--font-display);font-weight:560;font-size:var(--fs-display);
  line-height:1.02;letter-spacing:-.02em}
.display em{font-style:italic;color:var(--accent)}
:root[data-theme="light"] .display em{color:var(--accent-line)}
.h2{font-family:var(--font-display);font-weight:560;font-size:var(--fs-h2);letter-spacing:-.015em}
.label{font-family:var(--font-mono);font-size:var(--fs-micro);letter-spacing:var(--tr-label);
  text-transform:uppercase;color:var(--dim)}
.tabular{font-variant-numeric:tabular-nums}
.prose{max-width:66ch}

/* ── SHELL / STATUS STRIP / RAIL ── */
.shell{display:grid;grid-template-columns:240px 1fr;grid-template-rows:auto 1fr;min-height:100vh;position:relative;z-index:1}
.strip{grid-column:1/-1;position:sticky;top:0;z-index:20;display:flex;align-items:center;
  justify-content:space-between;gap:12px;padding:9px 18px;background:var(--grad-face);
  border-bottom:1px solid var(--hair);font-family:var(--font-mono);font-size:var(--fs-micro);
  letter-spacing:.09em;text-transform:uppercase;color:var(--dim)}
.strip .code{color:var(--text)} .strip .code i{color:var(--accent);font-style:normal}
.strip .clock{color:var(--text);font-variant-numeric:tabular-nums}
.strip .dot{width:6px;height:6px;border-radius:50%;background:var(--accent);
  box-shadow:0 0 8px var(--accent);animation:pulse 2s infinite ease-in-out}
@keyframes pulse{0%,100%{opacity:1}50%{opacity:.3}}

.rail{border-right:1px solid var(--hair);padding:14px 0;background:var(--panel)}
.nav-item{display:grid;grid-template-columns:auto 1fr auto;gap:10px;align-items:center;width:100%;
  text-align:left;padding:9px 14px;font-family:var(--font-mono);font-size:var(--fs-small);
  color:var(--dim);text-transform:uppercase;letter-spacing:.06em;border-left:2px solid transparent;
  transition:color .14s ease-out,border-color .14s ease-out,background .14s ease-out}
.nav-item .idx{color:var(--faint)} .nav-item .tick{color:var(--dim);font-variant-numeric:tabular-nums}
.nav-item svg{width:15px;height:15px;stroke:currentColor}
.nav-item:hover{color:var(--text);border-color:var(--hair-hot);
  background:color-mix(in srgb,var(--accent) 5%,transparent)}
.nav-item[aria-current="true"]{color:var(--text);border-color:var(--accent);
  background:linear-gradient(90deg,color-mix(in srgb,var(--accent) 10%,transparent),transparent)}
.nav-item[aria-current="true"] svg{stroke:var(--accent)}

/* ── STAGE / MÓDULO / crop-ticks ── */
.stage{padding:20px;background:var(--grid-hair);display:grid;gap:1px;
  grid-template-columns:repeat(12,1fr);background-color:transparent}
.module{position:relative;background:var(--grad-face);border:1px solid var(--hair);
  border-radius:var(--r-1);padding:18px;box-shadow:var(--elev-1)}
.module.live{background:var(--grad-signal);border-top:1px solid var(--accent)}
.module::before,.module::after{content:"";position:absolute;width:9px;height:9px;border:1px solid var(--accent);pointer-events:none}
.module::before{top:5px;left:5px;border-right:0;border-bottom:0}
.module::after{bottom:5px;right:5px;border-left:0;border-top:0}
.module__hd{display:flex;justify-content:space-between;align-items:center;
  padding-bottom:10px;margin-bottom:14px;border-bottom:1px solid var(--hair)}

/* ── HERO ── */
.hero{grid-column:1/-1;display:grid;grid-template-columns:1.5fr .95fr;gap:1px;background:var(--hair)}
.hero__left{background:var(--ink);padding:clamp(24px,4vw,40px)}
.hero__right{background:var(--grad-face);padding:24px;display:flex;flex-direction:column;gap:14px}
.hero__eyebrow{font-family:var(--font-mono);font-size:var(--fs-micro);letter-spacing:.18em;
  text-transform:uppercase;color:var(--accent-line);margin-bottom:16px}
.hero .display{margin-bottom:14px}
.hero__sub{max-width:44ch;color:var(--dim)}
.stat-row{display:flex;gap:28px;margin-top:24px}
.stat b{font-family:var(--font-display);font-weight:560;font-size:1.7rem;font-variant-numeric:tabular-nums;display:block}
.stat span{font-family:var(--font-mono);font-size:var(--fs-micro);letter-spacing:.14em;
  text-transform:uppercase;color:var(--faint)}
.gauge__num{font-family:var(--font-display);font-weight:560;font-size:var(--fs-numeral);
  color:var(--accent);text-shadow:var(--glow-phos);font-variant-numeric:tabular-nums;line-height:.9}
:root[data-theme="light"] .gauge__num{color:var(--accent-line);text-shadow:none}

/* ── FLASHCARD ── */
.card{perspective:1200px}
.card__inner{position:relative;transition:transform .24s cubic-bezier(.2,.8,.2,1);transform-style:preserve-3d}
.card[data-flipped="true"] .card__inner{transform:rotateY(180deg)}
.card__face{border:1px solid var(--hair);border-radius:var(--r-1);background:var(--grad-face);
  padding:20px;box-shadow:var(--elev-1);backface-visibility:hidden}
.card__back{position:absolute;inset:0;transform:rotateY(180deg)}
.card__tab{display:flex;gap:10px;font-family:var(--font-mono);font-size:var(--fs-micro);
  letter-spacing:var(--tr-label);text-transform:uppercase;color:var(--faint);
  padding-bottom:10px;border-bottom:1px solid var(--hair)}
.card__q,.card__a{margin-top:12px;max-width:60ch}
.card__a .term{font-family:var(--font-mono);color:var(--accent-line);
  background:color-mix(in srgb,var(--accent) 8%,transparent);padding:.05em .4em;border-radius:var(--r-1)}
.card__hint{margin-top:14px;font-family:var(--font-mono);font-size:var(--fs-micro);color:var(--dim)}

/* ── MÓVIL ── */
@media (max-width:860px){
  .shell{grid-template-columns:1fr}
  .rail{position:fixed;bottom:0;left:0;right:0;top:auto;z-index:30;display:flex;overflow-x:auto;
    border-right:0;border-top:1px solid var(--hair);padding:0}
  .nav-item{flex:0 0 auto;min-height:44px;border-left:0;border-top:2px solid transparent;flex-direction:column;gap:2px}
  .nav-item[aria-current="true"]{border-left:0;border-top-color:var(--accent)}
  .hero,.stage{grid-template-columns:1fr}
  .hero__right{border-top:1px solid var(--hair)}
  .module{grid-column:1/-1 !important}
}

/* ── MOTION GATE (global) ── */
@media (prefers-reduced-motion:reduce){
  *,*::before,*::after{animation-duration:.001ms!important;animation-iteration-count:1!important;transition-duration:.001ms!important}
  .card[data-flipped="true"] .card__inner{transform:none}
  .card[data-flipped="true"] .card__front{display:none}
}
```

---

## 9. Checklist de implementación priorizado

Ordenado por **mayor salto de percepción por unidad de esfuerzo** — implementa de arriba abajo.

1. **Tokens + base tintada + grano + tipografía embebida (Fraunces + Plex Mono).** El 60% del salto anti-slop vive aquí: petróleo/enamel tintado (no #000/zinc), fósforo único, y la cara Fraunces grabada. Sin esto nada más se lee "2026". **Empieza aquí.**
2. **Status strip + rail modular con crop-ticks + hairline grid.** Instala el chasis de "consola", no de "landing". Cambia la lectura de toda la página de un plumazo.
3. **Hero punchy (H1 Fraunces 2 líneas + stat-tiles), SIN muro de texto.** Invierte directamente el defecto #1 del intento rechazado.
4. **Signature: readiness gauge canvas + calibration sweep.** El momento memorable diario; alto impacto, esfuerzo medio (adaptar script base de `instrument`).
5. **Signature 2: live agent state-graph + inked-node progress.** Ata la metáfora al mundo del rol; reusa el motor canvas.
6. **Flashcard Q&A con flip 3D + set de iconos de línea (§7) reemplazando TODO emoji.** Núcleo de uso diario; los iconos matan el último tell de plantilla.
7. **Gap-table grado Bloomberg + chips de término.** Densidad-como-belleza; `overflow-x:auto` + primera col sticky en móvil.
8. **Command palette (⌘K) + búsqueda difusa sobre las 156 cards.** Eleva la sensación "operador", pero funcionalmente secundario.
9. **English/TTS ("TRANSMISSION") + waveform canvas.** Módulo aislado; último.
10. **Pase final de a11y/AA:** verificar contraste `--dim`≥14px, fósforo nunca como texto (olive en light), zonas readiness con label+forma, `aria-label` numéricos, focus-visible fósforo en nav/cards/palette, gate `prefers-reduced-motion` (pausar loop del grafo también en modo drill), tablas sin overflow horizontal del body a 360px.

---

**Oportunidades de mejora / riesgos (honesto):**
- **Peso del artifact:** dos fuentes base64 (Fraunces + Plex Mono) pueden sumar ~70–110KB. Si el límite aprieta, la jugada correcta es **embeber solo Fraunces** (identidad no-negociable) y dejar el mono al stack de sistema — degradación aceptable en la máquina Windows de Cristian, ligera pérdida de consistencia en móvil/compartido. Decidir con el tamaño real medido, no a ciegas.
- **Fraunces + fósforo puede leerse "frío-elegante" pero no "urgente":** si en render el war-room se siente demasiado sereno, subir la presencia del `--danger`/`--warn` semántico en la gap-table y el dot LIVE, sin tocar la marca. Verificar en navegador real (gate render de `web-design-pro-2026`) antes de dar por bueno — este spec no está probado en pantalla.
- **156 flip-cards con `transform-style:preserve-3d`:** vigilar jank en móvil de gama baja; si aparece, virtualizar la lista (renderizar solo las visibles) y limitar el flip 3D al modo drill (una card a la vez), dejando reveal por crossfade en el grid denso.