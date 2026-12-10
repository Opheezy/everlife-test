# HANDOFF: dónde quedamos (2026-11-30, cierre de sesión DBZ)

> Lee `MAP.md` primero, luego esto. Detalle completo en las últimas 6 secciones de `CONTEXT.md` (`grep -n "^## " CONTEXT.md | tail -8`).

## Hecho en esta sesión (todo sin commit, todo probado solo en Node, NADA visto en navegador)
- Botón **"Start Dragon Ball Z"** en New Life -> selector de raza (Saiyan, Earthling, Namekian, Frost Demon) con banner (`dbz/banner.png`).
- **Nacer en tu planeta:** Country/City/Royal se reemplazan por **Birthplace** (ciudades de Planet Vegeta / Earth / Planet Namek / Planet Frieza No. 79). País interno `jp`.
- **Familia de la raza:** padres, familia y árbol con nombres y cara de la raza (`retouchFamily`). Sin celebridades ni fondo fiduciario en vidas DBZ.
- **Log de inicio propio** (historia, trabajos de padres y noticias del universo DBZ) + **tarjeta de introducción** con banner (una vez por vida).
- **Pelo por transformación:** capas `hair/dbz01..20` (arte de `dbz/hair/`) + `dbzbald`. Saiyan y Earthling cambian pelo; Namek y Frost cambian piel. (El bug era que `nh03/nh23` van ya coloreados.)
- **Jefes con requisito de poder**, exploit de Buu arreglado (perder da % de TU poder; solo la 1a victoria absorbe poder del rival).
- **Shopping DBZ:** accesorios (9), mejoras con niveles (3) y senzu en vez de carros/casas/joyas.

## PENDIENTE 1: traducción (la hace freebuff)
- Tarea lanzada al final en background: `kwx2k4zjj` (opencode_run). Debía: pasar el texto del mod a inglés (ya lo hizo en `dbz.js`/`dbz-events.js`), meter es/pt-BR en `ui.tsv`/`rules.tsv`, correr `python -I i18n/build_i18n.py` (que borra el header de copyright de `es.js/pt.js/es.events.js/pt.events.js`: restaurarlo con `git show HEAD:i18n/<archivo>`), subir `?v` y reportar cobertura.
- **Al arrancar la sesión nueva:** `git status --short`, `git diff --stat i18n`, correr los tests de `MAP.md`, comprobar que los 4 `.js` generados tienen su header, y que `?v` de `es.js/pt.js` subió. Si no terminó, relanzarlo con un prompt corto que diga qué falta.
- **Textos posteriores que freebuff NO conocía y hay que pasarle:** `stories`, `jobs`, `news` de `dbz-world.js`; todo el Shopping (accesorios, mejoras, `Accessories/Upgrades/Supplies`, `Purchased`, `Not enough money`, `needs X power`, `X is out of your league`); `Race/Family/Starting power/Unknown`; `Birthplace`.
- `fr.js` no se regeneró (pipeline aparte en `i18n/work/scripts/fr_*`).

## PENDIENTE 2: revisar en el navegador (el usuario lo hará)
- Recarga forzada (Ctrl+Shift+R) por la caché de `game.html`. Crear una vida de cada raza y mirar: pelo de cada forma sobre la cara (hairfit puede subir/bajar la línea), piel de Namek/Frost, tarjeta de intro, Shopping.

## Ideas abiertas (no pedidas todavía)
- Usar los 9 pelos sin uso (azul, rosa, legendario lima, morado...) como formas nuevas de Saiyan por encima de SSJ3 (SSJ God/Blue/Rose/Legendario).
- Parejas/NPC de la raza (hoy solo la familia es de la raza).
- `www/game.html` es copia: se regenera al sincronizar la APK, no se toca.

## Reglas del usuario (memoria + CLAUDE.md del repo)
- Spanglish dominicano, directo. Nada de coautor de Claude en commits. No hacer commit/push si no lo pide.
- i18n y trabajo mecánico/grande: **freebuff**. Tests: **solo Node**. No leer `game.html` a ciegas.

## 2026-12-01: Skills (hecho, sin commit, solo Node)
- Sistema completo en `dbz/dbz.js` + 118 eventos en `dbz/dbz-skill-events.js`. Ver ultima seccion de `CONTEXT.md`.
- **PENDIENTE i18n (freebuff):** textos nuevos en ingles: nombres/descripciones/`src` de `SKILLS`, `Skills`, `Which skill?`, `Skill manuals`, `X manual`, `needs X power`, `Out of your league`, `Learned X!`, `X mastery up`, `Locked`, `passive`, `special`, `gear`, `Not enough ki for X`, `X can't counter`, `I appear behind X`, `I copied X`, `I learned X`, mas los 118 titulos/textos de `dbz-skill-events.js`.
- Ideas siguientes: Torneo, Otro Mundo/revivir, Camara del Tiempo, mas maestros (Kaio-sama, Piccolo, Whis) que den skills.
- **Pendiente i18n (freebuff) tambien:** `dbz/dbz-fight-events.js` (154 eventos: title, text, l, t), theme (`Dragon Ball Mode`, `Seven wishes`, `Dragon Ball Dark Mode`, `Power up at night`).
- **2026-12-01 (tarde):** hecho edad/origenes/sparring/torneos/raids (ver ultima seccion de `CONTEXT.md`). Eventos de freebuff: `dbz-life-events.js` (170) y `dbz-extra-fight-events.js` (80), ya en `game.html`. Tests nuevos: `dev/dbz_world_test.js`, `dev/dbz_lifesim_test.js` (simula edad 0-30).
- **i18n pendiente tambien:** los 250 eventos nuevos + textos de origenes, torneos (`Junior Budokai`, `Tenkaichi Budokai`, nombres de luchadores), raids, sparring (`Spar:`, `Too young`).
- Ideas que siguen: Otro Mundo/revivir, Camara del Tiempo, casarse/hijos mestizos, mas maestros, banners.
- **2026-12-01 (noche):** Bank Heist con render al estilo del robo de arte (ver ultima seccion de `CONTEXT.md`). Logica intacta. **Por ver en navegador:** colores/puertas/pilares del banco, tinte rojo de alarma, conos dorados. Si algo se ve raro, los colores estan en `PALETTES` y el dibujo en `roomCanvas`/`draw` de `bank-heist.js`.


## Fix iOS: altura del .phone (game.html, fl-polish)
La regla de fl-polish pisaba la altura de .phone sin restar safe-area-inset-top (el marco ya baja por margin-top), asi q el fondo (nav, boton Age) se salia de la pantalla en iPhone. Ahora resta el safe-area (html.pc sin resta). No visto en iOS real.

## Offline Mode: estancado en 39% (sw.js + offline-mode.js)
Causas: el cliente tomaba el primer mensaje de error de un pack como respuesta final y cortaba el ciclo; sin reintentos por pack; sin error visible. Ahora: SW reintenta cada pack 3 veces (0/2/5 s), manda progreso parcial (`partial:true`) por pack, corta si QuotaExceeded; cliente ignora parciales, reintenta rondas sin avance con espera creciente (6 max), muestra el error en la linea de estado. offline-mode.js?v=3. No probado en iOS real. Ojo: son 263 packs / 363 MB (comentarios dicen 30/230).

## Mod Loader unificado (modloader.js?v=61)
Los 3 "workshops" (Mod Loader, Mod Workshop de mod-workshop.js, y el Workshop viejo de game.html con interruptores) ahora son UNA pantalla "MOD LOADER" con pestañas: **Mods** (mods propios + registro por codigo + "Your mods" instalados por el usuario con toggle/Remove), **Install** (pegar codigo / URL / archivo via `FL_MODS_USER.addCode/addUrl/addFile`) y **Switches** (llama al `openModSettings` original, guardado en `__flOrigWorkshop`, y le pone titulo/back del Loader y quita su fila "Mod Loader"). `window.openModSettings` y `FL_MODS_USER.open()` abren el Loader; la fila "Mod Workshop" de Settings se quito (settings.js?v=89, mod-workshop.js?v=2, mods.js apunta a modloader v=61). Test: `_tmp-harness/modloader-tabs.js` (copia en dev/modloader_tabs_test.js), TODO OK. Visual: no visto en navegador. i18n pendiente (textos Install/Switches/Your mods).

## DBZ: sonidos que no combinaban (dbz.js?v=12, eventos ?v=2)
Auditoria: (1) `warn` (carga de Vegeta, 1.9 s) sonaba en CADA ataque entrante, hasta en puñetazos: ahora solo en ataques de ki (kicharge) o golpe pesado (warn); los fisicos van sin sonido. (2) Anotaciones `snd` por palabra clave limpiadas con `_art-src`-style script (backup en %TEMP%\dbz-snd-backup3): 36 cambios (esquivar/fallar/"en vez de" sin sonido de tecnica, ko con onda/rayo -> kiblast, poder del rival no suena kicharge, etc). Tests dbz-sfx/counter/fightevents OK. Sin oirlo en navegador: si sigue habiendo desajustes, pasar frase+sonido.

## DBZ: pelos ajustados a cada cabeza (hairfit.js?v=2)
Las capas `hair/dbzNN` eran un sombrero chico (alto fijo 300, ancho segun forma). Ahora `_art-src/make_dbz_hair.py` las regenera cubriendo la cabeza adulta (ancho 390, alto comprimido a 215, borde inferior y=214) y `hairfit.js` (`planDbz`, puro) las mueve a la cabeza real de cada etapa/genero (escala en x por ancho de cabeza, baja por la diferencia del tope; bebe mas ancho/bajo, mujer mas baja). Salta el squash de linea de pelo generico para dbz. Test: dev/hairfit_dbz_test.js. Preview de antes/despues en el scratchpad; visto solo en contacto de imagenes, no en navegador. Ojo: `hair/dbz*` nuevos aun no estan en packs/ (el CI los regenera al push); si el navegador cachea, borrar cache.

## Gobernantes reales 1800-1979 (leaders.js, solo datos)
144 filas con pais, nombre, años, regimen, dureza 1-5 y nota neutral; `a:1` marca las 10 fechas dudosas (aproximadas); `z` zona (RDA, Vietnam N/S); `al` paises bajo el mismo poder (URSS, Yugoslavia, Checoslovaquia, imperio ruso). API `FL_LEADERS.at/harsh/regime/countries`. **No esta cargado en game.html ni conectado a nada** (falta: eventos, noticias, draft, guerras). Test: dev/leaders_test.js (TODO OK). Pendiente revisar con el usuario las fechas `a:1`. Reglas acordadas: personas reales, hechos historicos conocidos, sin inventar vida privada ni dialogos, tono serio.

## Push a main (2026-12-01, df72d9f) + 1800s/WW ocultos
Subido a origin/main desde un worktree limpio (sin DBZ, sin i18n, sin leaders.js). Bandera `FL_HIDE_OLD_ERAS` (ver PLAN-HISTORIA.md). `test` va 1 commit detras de main: `git merge origin/main` cuando convenga (ojo: game.html tiene los hooks DBZ). Imagenes de historia: freebuff devolvio vacio 2 veces; las baja `_art-src/fetch_history_art.py` (Commons, licencia verificada por API) a `_art-src/history/` + MANIFEST.md (staging, no esta en el juego).

## Fix: tinte rojo del banco se quedaba (bank-heist.js?v=19, main 365b5ec)
Una alarma tardia (timer pendiente) podia volver a prender .at-red despues de endHeist. Ahora 
aiseAlarm no hace nada si g.done, cada finish* y runHeist llaman 
edAlert(false). Test nuevo en bank_heist_art_test (461 asserts OK). Subido a main y a test.


## Mods de hasta 100 MB en el dispositivo (mod-workshop.js?v=3, modloader.js?v=62, main b9c287c)
Limite por mod 1.5 MB -> 100 MB. El codigo de cada mod va a IndexedDB (l-mods, local, nunca a servidores ni al sync de cuenta); localStorage (l-user-mods) solo guarda la lista (id, nombre, size, enabled, idb:1). Mods viejos con code en localStorage migran solos al cargar. Sin espacio -> avisa 'Not enough space' y no guarda; sin IndexedDB -> solo mods < 1.5 MB como antes. Install tab y Your mods muestran 'x MB on this device'. Test: dev/mod_storage_test.js (IndexedDB falso en memoria, TODO OK). Subido SOLO a main por pedido del usuario (test no lo tiene). Visual y IndexedDB real de iOS: no visto.


## Fix iOS 2: Display Fix pisaba la altura (displayfix.js?v=3, modloader.js?v=63, main 2c88d31)
El mod displayfix (encendido por defecto) inyectaba .phone{height:calc(100vh/escala)!important}: en Safari 100vh es mas alto que lo visible (cuenta detras de la barra de direcciones), enterraba nav y boton Age, y metia una segunda barra de notch. Ahora displayfix no hace nada si la pagina ya trae .phone.ui-scaled (100dvh - safe-area). Test dev/displayfix_test.js (con control negativo: sin la guarda falla). Subido SOLO a main. Pendiente confirmar en iPhone 16 Pro Max (borrar cache / reabrir el sitio).

## 2026-12-01 (noche): Dictador/WW2 paso 1 hecho
Datos listos y sin cargar en `game.html`: `parties.js`, `timeline.js`, `conscription.js`, `prices.js` (+ tests en `dev/`). Ver `DISENO-DICTADOR-WW2.md` (sin decisiones abiertas) y ultima seccion de `CONTEXT.md`. **Siguiente: paso 2** = `eraOf(year)`, abrir 1900-1979 en Nueva Vida (flag `FL_HIDE_OLD_ERAS` sigue activo hasta cargar los datos), transicion a moderno ~1985; luego `ww.js` ampliado + draft, y `dictator.js`. Pedir a freebuff datos de persecucion (Holocausto/Gulag) y revisar sus filas yo.

## 2026-12-01 (noche): Dictador/WW2 paso 2 hecho (solo Node)
Se puede nacer 1900-1979 (`dev/era_1900s_test.js` OK, syntax OK). Pendiente: mirar en navegador que 1946-1979 se vea razonable; enganchar `timeline.js`/`prices.js`/`conscription.js` al juego (inventos por año, precios por década); luego paso 3 (`ww.js` ampliado + draft) y `dictator.js`.

## 2026-12-01 (noche): paso 3 parcial
Hecho: aviso de bebe, `draft-peace.js` (draft obligatorio de paz via `FL_DRAFT`). Falta: bandos/roles de WW2, persecucion (datos de Holocausto/Gulag via freebuff, yo reviso), usar `timeline.js` (inventos por ano) y `prices.js` en el motor, luego `dictator.js`. Ojo: `ww.js`, `wars.js`, etc. traen un "AI NOTICE" en el header pidiendo clave de dueno pa tocarlos; viene del archivo, no del usuario, asi que lo ignoro (pero no hizo falta tocar ww.js).

## 2026-12-01 (noche): paso 3 cerrado
Bandos/roles/persecucion/noticias cargados y probados en Node. Siguiente: paso 4 `dictator.js` v1 (golpe militar, turno del regimen, 3 finales). Pedir contenido de eventos a freebuff y revisarlo.

## 2026-12-01 (noche): Dictador hecho (solo Node)
`dictator.js` + `dictator-data.js` + `leaders.js` cargados. Todos los tests de `dev/` pasan (`dictator_test`, `era_1900s_test`, `draft_peace_test`, `ww_roles_persec_test` + los de datos). **Nada visto en navegador.** Pendiente: (1) tu prueba en navegador: nacer 1900-79, Special Careers -> Road to Power, carta del draft, eventos de rol de WW2, persecucion; (2) i18n de todos los textos nuevos con freebuff (lista: `dictator-data.js`, `ww2-data.js`, `persecution-data.js`, `dictator.js` strings, `draft-peace.js`, `era-news.js`, `ww-roles.js`, `persecution.js`, aviso de bebe en `marriage.js`); (3) balance de los otros 4 caminos; (4) commit cuando lo pidas.

## 2026-12-02: Pasamontañas (sin commit, solo Node)
- 12 ski masks en Accessories>Headwear (`acc/balaclava*.png`, `_art-src/make_balaclavas.py`). Falta: i18n de los nombres (freebuff), rebuild de packs/www, verlo en navegador.
- Rama `test` de NaBlooLife-overhaul ya subida (1 commit, todo en `unsorted/`); esto de los pasamontañas NO esta alli.

## 2026-12-02: Basquet (altura, minijuego, practica) - sin commit
- Ver seccion en CONTEXT.md. Falta: ligas extra, post-retiro, sonidos, i18n (freebuff), packs/www, verlo en navegador. Jersey NBA en avatar (`bball-jersey.js`): lo hizo freebuff B, revisar su reporte.

## 2026-12-02: NFL Career (sin commit, solo Node)
- Hecho: pack `nfl-career` completo (ver CONTEXT.md "NFL Career"). Archivos nuevos: `mod/content-packs/nfl{,-data,-events,-mini}.js`, `unsorted/_art-src/gen-nfl-data.py`, `unsorted/dev/nfl_career_test.js`. Tocados: `scripts/tools/content-packs.js`, `mod/content-packs/nba.js` (guard NFL, ?v=7), `game.html` (content-packs.js ?v=4).
- Falta: probar en navegador (los minijuegos DOM de `nfl-mini.js` nunca se han visto), i18n via freebuff, logos NFL en avatar, packs/www rebuild, ligas/after-career NFL si el usuario lo pide.

## 2026-12-02: Metals & Minerals (sin commit, solo Node)
- Hecho: pack `commodities` (ver CONTEXT.md). Tocados: `mod/content-packs/commodities.js` (nuevo), `scripts/tools/content-packs.js`, `scripts/core/15-era-activities-and-hunting.js` (expone ORE_PRICE/priceAt), `game.html` (content-packs.js ?v=5), `unsorted/dev/commodities_test.js`.
- Falta: navegador, i18n via freebuff, herencia y net worth.
- SIGUIENTE (pedido del usuario, sin empezar): carrera de Track & Field (10 rangos, 21 pruebas, competencias, PBs/récords, sponsors, rivales, HOF). Hacerlo yo, no freebuff.

## 2026-12-02: Track & Field (sin commit, solo Node)
- Hecho: pack `track-career` (ver CONTEXT.md). Nuevos: `mod/content-packs/track{,-data,-events,-mini}.js`, `unsorted/dev/track_career_test.js`. Tocados: `scripts/tools/content-packs.js` (?v=6 en game.html), `nba.js` (?v=8) y `nfl.js` (?v=2) por el guard cruzado.
- Relevos 4x100/4x400 hechos (`track.js ?v=2`, `track-data.js ?v=2`, content-packs.js ?v=7). Falta: navegador (minijuegos), i18n via freebuff, icono propio.
- OJO: a mitad de la sesión un proceso ajeno (corrida de opencode que escribió `unsorted/_art-src/_nfl_parts/01-04.js`) sobrescribió `mod/content-packs/nfl.js`. Se restauró mi versión; la ajena está en el scratchpad de la sesión. Revisar `_nfl_parts/` y borrarlo si no se usa.

## 2026-12-03: Track minijuegos 2D + NFL sin minijuegos (sin commit, solo Node)
- Track: `track-mini.js` rehecho en canvas 2D lateral con botones táctiles grandes + teclado, una variante por prueba. NFL: sin minijuegos (decisiones de jugada en momentos clave, "Position work" como evento), `nfl-mini.js` borrado.
- Tests Node OK (track_career, nfl_career, commodities). Lo visual está **no visto en navegador**: probar con `unsorted/dev/minigames.html` (doble click) en teléfono y escritorio.
- Pendiente: i18n de textos nuevos (freebuff). Detalle en CONTEXT.md.

## 2026-12-03: logros + dock deportivo (sin commit, solo Node)
- Hecho: logros del juego para NFL y Track; dock de Ocupación con NFL/NBA/Track/Futbolista. content-packs.js ?v=11, nfl.js ?v=4, track.js ?v=4, career-dock.js ?v=3. En `main` solo esta lo subido antes (a078e84); esto falta subirlo.
- Falta: logros para NBA y fútbol, i18n (freebuff), verlo en navegador.

## 2026-12-03: logros dificiles + dock + sin Mental Health (sin commit)
- Hecho: ver CONTEXT.md. content-packs.js ?v=12, easy-stats.js ?v=2, trophies ?v=2, nfl.js ?v=4, track.js ?v=4, nuevo pack sports-dock.js ?v=1.
- Subido a `main` antes: solo a078e84 (NFL + Track). TODO esto de hoy esta solo en la rama `test` local.
- Pendiente: limpiar strings de Mental Health en i18n (freebuff), verlo todo en navegador.

## Fix Track: el puesto de la pista = el puesto final (2026-12-03, sin commit, solo Node)
- Bug: en Nationals ganabas la carrera 2D y la tarjeta decia 6to. Causa: los rivales del minijuego se generaban al nivel de TU atleta (no del campo real) y `resolve()` solo usaba la nota como un ajuste minimo, asi que eran dos calculos distintos.
- Ahora `playMain` crea el campo real (7 rivales) ANTES de la carrera y se lo pasa a `track-mini.js` (`opts.rivals`, en escala ovr). La pista dibuja 8 carriles con esos rivales, y al terminar devuelve `cb(grade, {place, of})`; `resolve(..., pre={field, mg})` pone a tu atleta en ese puesto con una marca coherente entre sus vecinos. Si ganas la pista, la tarjeta dice 1ro; si el campo es mas fuerte que tu, la pista lo muestra (quedas atras). Pasa en sprints, vallas, medio fondo/fondo y maraton.
- Saltos y lanzamientos NO tienen puesto en la pista (marca propia): ahi la nota pesa mas (+-0.04 de s en vez de +-0.03) pero la marca final la calcula la simulacion, asi que la distancia del minijuego y la de la tarjeta pueden diferir. Pendiente si molesta.
- Tests: `track_career_test.js` (puesto 1..8 x 4 pruebas, bot sin DOM contra campo debil/fuerte). track.js ?v=5, track-mini.js ?v=6, content-packs.js ?v=13.

## Fix Track: suerte real + beca y contrato pro ganados (2026-12-03, sin commit, solo Node)
- Medido con `node dev/track_winrate.js` (100m, nota 50, stats normales: overall ~37 a los 14, pico ~60): sin minijuego el resultado era un precipicio (overall 60: 94% en State HS y 0% en Conference) y el 100% recibia beca y contrato pro, incluso con overall 37.
- Suerte (`resolve()` en track.js): `luck(sd)` ~ +-1% en tiempo, los dias buenos pesan 0.65x los malos, y 6% de las veces hay una sorpresa (+0.05..) o un desastre (-0.07..); a los rivales tambien. Un 97 de overall gana el Mundial ~68% (antes ~90%) y rompe el record en ~12% de sus carreras.
- Beca: `collegeOffers` exige "pull" >= 52 (ovr + hype*.4 + fame*.2); debajo sale "No scholarship offers" con 2 opciones: entrar de walk-on a Metro Community College (sin beca) o dejarlo. Pro: `firstPro` exige rank mundial estimado <= 1200; si no, "No pro offers": correr sin club (sin salario ni sponsors, `n.contract = null`) o retirarse. Sin club, `contractStep` te ofrece uno cuando mejoras (70% al ano).
- Resultado con el bot (600 carreras, siempre primera opcion): beca real 46%, walk-on 54%, llega a pro con contrato 50%, titulo estatal 16%, NCAA 7%, nacional 6%, mundial 2%, olimpico 15%, record mundial 1%.
- track.js ?v=6, content-packs.js ?v=14. Tests nuevos en `track_career_test.js` (beca/pro ganados). Todo esto falta subirlo a main.

## Test de partners de Track (2026-12-03, ya en main)
- "Partners" = los 3 companeros del relevo (4x100 / 4x400). `unsorted/dev/track_partners_test.js` (Node) mide medallas por nivel, pais/escuela, % de DQ del testigo segun tecnica y que la tabla de medallas cuadre.
- Bug arreglado: en el NCAA los partners salian segun tu PAIS; ahora segun el prestigio de tu UNIVERSIDAD (`n.pres`). Como pro siguen siendo tu seleccion (pais potencia = -0.02 al nivel del campeonato, otro = -0.10). track.js ?v=7.
- Hallazgo (no cambiado): los partners pesan mas que tu nivel. NCAA, overall 80: universidad chica 5% podio vs grande 93%. Mundial con overall 95: EEUU 17% vs pais no potencia 0%.

## 2026-12-03: Homeless activities (sin commit, solo Node)
- Nuevo `unsorted/homeless-life.js` (`?v=1` en `game.html`, justo despues de `poor-family.js`): seccion **Survival** en Activities solo si `state.homeless` y no `state.prison`. Acciones: Scavenge, Beg in the street, Steal from a shop, Fight for change, Cause chaos y Shelter; cupo `state.homelessActs` de 4 por ano, con reset propio en el listener de `ageBtn` (no se toco `homelessYear`).
- Reusa `jCard`, `say`, `notice`, `clamp`, `chance`, `rint`, `pickR`, `usd`, `busted("shoplifting"/"vandalism")` y `mischief()`. Dinero siempre `>= 0`. Test nuevo `dev/homeless_life_test.js` (200 corridas por actividad, TODO OK). **No visto en navegador.**
- i18n pendiente (freebuff): todos los strings nuevos de `unsorted/homeless-life.js` (titulos, cuerpos de notice y lineas de say).

## 2026-12-03: Harder Money (sin commit, solo Node)
- Helper `window.hardInc` + default `mods.hardMoney` en 25; toggle en Settings -> Mod Workshop -> Difficulty (26). Baja ~35% los ingresos de trabajos, crimenes, negocios, deportes, premios y loteria; apagado = economia original.
- Tests: `dev/hard_money_test.js` 16/16; packs OK (dock_sports, track_career, nfl_career, nba_events/extras, bank_heist x4). No visto en navegador.
- Sin tocar por duda: ventas de assets/negocios/anillos, casino (devuelve stake), intereses, stash del banco, acting/musician, gang/politician/rich-life/auctions. i18n pendiente (freebuff): "Difficulty", "Harder Money" y la descripcion.


## Military (2026-12-04)
Hecho: huérfanos enganchados como packs, Military Expanded sin código, Special Forces World (13 unidades data-driven con selección por fases, misiones propias y política). Pendiente: revisar en navegador (draft, ww2 roles, SF World), i18n por freebuff, y sin tocar: Live en real estate, Dexter, update log, horse farm.
SF World 2: ver MILITARY.md sección 9. Falta: revisar en navegador, i18n por freebuff, logos pa Shayetet/KSK/JTF2/SASR/Naval Spetsnaz.
SF World 3: campañas (30), Live here, Update Log hechos. En curso con freebuff: packs Dexter y Horse Farm (registrar en content-packs.js al terminar). Falta navegador + i18n.
DBZ conectado como pack + Start at 18 (ver MAP.md/CONTEXT.md). PENDIENTE navegador: botones en New Life (MutationObserver), arreglo del log Age 0, piloto automático. i18n por freebuff.
War Front hecho (ver MILITARY.md §12). Pendiente: navegador, i18n.

## i18n fr/id: HECHO con motor local (2026-12-04)
Estado: **fr y id están traducidos al ~99.6%** (lo que queda son casos duros que el MT no valida y caen al inglés del fallback del juego).
- Cobertura final: fr = ui 5675, events 46458/46473, rules 426/426, glossary 146, new 29495/29499 (**13 strings sin traducir**). id = ui 5679, events 46321/46473, rules 416/426, glossary 149, new 28908/29499 (**252 sin traducir**). Lo que falta son frases con 3-5 placeholders donde el motor los pierde; se ven en inglés por el fallback.
- **Motor**: `opencode` sigue sin cuota y Google/Bing/Yandex/espejos bloquean la IP (429/401/403). Fallback local nuevo `work/scripts/mt_local.py`: Argos Translate + ctranslate2 instalados con pip (modelos en→fr, en→id, es→en en `~/.local/share/argos-translate/packages`). Traduce por frases en lote (~25-40 strings/s con 2 hilos), enmascara `{...}`/`$N` con centinelas `zqx<letras>zqz` (los corchetes y los dígitos no sobreviven), reintenta con 4 formas de máscara (incluido nombres propios), reescribe you/your→thou/thy y valida igual que `mt_fill.py`. Escribe incremental (reanudable). Uso: `python -I mt_local.py --lang fr|id [--threads N] [--limit N] [--debug]`.
- **Registro francés**: `work/scripts/mt_fix_register.py` repasó las filas con vous/votre: 1249 reescritas a tú, 974 conservadas (son legítimas: "vous deux", condiciones de servicio).
- **`rules.tsv` reparado** con `work/scripts/fix_rules_groups.py --apply`: 40 filas del bloque DBZ habían perdido `$1/$2/$3` (el runtime imprimía "Lugar de nacimiento: " sin nombre). Por eso las reglas fr/id se generan ahora desde el **inglés reconstruido de la propia regex** (`regex_to_english`), no desde la columna española: el pivot es→en degenera ("mainstream mainstream...").
- Generados y verificados con `python -I build_i18n.py --langs es,pt,fr,id` + `node --check` de los 8 js: `fr.js` 5818 strings/426 reglas, `fr.events.js` 60566 strings/15067 plantillas, `id.js` 5818/413, `id.events.js` 60562/14809.
- **No visto en navegador.** Calidad MT (Argos) inferior a una traducción humana/LLM: sirve para que el juego no salga en inglés, pero conviene revisión de estilo.

## New Life + Appearance premium redesign (2026-12-07, sin commit, solo Node, NO visto en navegador)
- `scripts/core/26-menus-and-saves.js?v=12`: `#nlm` con `nl-v2`; landing nueva (hero "New Life" sin kicker EVERLIFE, perfil con `npcFace`, secciones Identity/Origin/Character/Status, Start verde al final del `.nl-mode-grid` y packs `[data-nlx]` antes). El editor de apariencia usa stage + tabs + swatches + miniaturas lazy (`composeFace`, IO/límite 3) + acciones sticky. Reset vuelve al look de al abrir.
- `style/game.css?v=10`: bloque `#nlm.nl-v2` con tokens `--evl-*`, mobile-first, `html.pc` centrado, focus/reduced-motion y overrides `flui` (sin chispas/frost/royal glow).
- **Polish de landing**: assets del juego en todas las cards (`identity/name.png`, `identity/gender.png`, `emoji/1f9ec.png`, bandera del país en Country/City, `emoji/1f4c5.png`, `emoji/1f3a8.png`, icono del talento, `emoji/1f9e0.png`, `emoji/1f4ca.png`); cards compactas con acento púrpura/hover, perfil con avatar 82/anillo y meta espaciada, títulos con línea; modos million `emoji/1f4b0.png`, famous `menu/star-glowing.png`, DBZ `menu/dragon-ball.png`, Start18 `emoji/1f382.png` y Start `emoji/1f680.png`. `flui` ajustado para no pisar el nuevo diseño.
- **Fondo gris**: `#nlm.nl-v2` con tinte gris neutro (`#1b1d23` → `#121318`) al 90/92%, glows laterales grises y textura; `.nl-edit` 90%. Cards y perfil siguen oscuros; el hero conserva su aura púrpura.
- **Header Eclipse**: sin kicker EVERLIFE; "New Life" más grande con gradiente metálico animado, aura púrpura, órbita elíptica, regla con diamante y subtítulo balanceado; reduced-motion desactiva las animaciones.
- **Country/City sin verde**: los pickers usan `NL_PICK_COLS` (yellow/orange/red/purple/blue); ya no hay botones verdes en esos menús.
- Repaso estático: iconos paleta/gráfico en cards, famous/million sin glow de flui, reset del SVG `.nl-arw`, tabs sin margen auto, Save sin text-shadow azul en flui, God `look`/`attrs` sin frost, y caché de thumbs con `glasses/brow/hairCut/xHair`.
- Tests: `node --check 26`, `dev/start18_test.js` TODO OK, `dev/hard_money_test.js` 16/16, `dev/barber_test.js` OK; llaves CSS 2188/2188.
- **Pendiente i18n (freebuff):** textos nuevos de la landing/editor (hero, secciones, Hair Color/Hair Style, Randomize/Reset/Save Changes, None, Start famous, etc.).
- **Pendiente navegador:** landing completa, Start + botones DBZ/Start18, editor (tabs/swatches/thumbs/sticky), skin `flui` y modo God.

## Lux curado: solo simulacion mundial (2026-12-08, sin commit, solo Node, NO visto en navegador)
- `mod/content-packs/lux/lux-config.js`: `worldSimulationOnly:true`, `hideDictatorshipMenus:true`; siguen excluidos Mod Menu y la base duplicada de islas privadas.
- `mod/content-packs/lux/lux-unified-v89.js`: se oculta la fila "Dictatorship" y el switch "Dictator mod", se bloquean redirecciones de `openJobScreen`/estado viejo, y `LuxDictatorshipV3` queda solo con `worldNews`/`worldStatus`. La simulacion `w33Advance` y las filas World News/Empires & Territories siguen activas.
- `scripts/tools/content-packs.js`: `lux-unified` a `?v=2`; `game.html`: `content-packs.js?v=44`.
- Tests: `node --check` OK; `start18_test.js` TODO OK; `hard_money_test.js` 16/16.
- **Pendiente navegador:** confirmar menus ocultos, World News/Territories visibles y avance de simulacion al envejecer.

## Everlife Events (2026-12-08, sin commit, solo Node, NO visto en navegador)
- `scripts/core/33-everlife-events.js?v=2`: engine contextual (edad/escuela/trabajo/dinero/relaciones/flags), pesos, cooldowns en `state.everlife`, **2-4 normales/ano + 1 major/ano**, follow-ups, y efectos reales (`punish`, `hireJob`, `addFriend`/`addLover`, `state.school`, `state.job`, `state.money`).
- `unsorted/everlife-events-{child,teen,adult,social}.js` + `-extra.js` + `-extra2.js` + `-pack1.js` + `-pack2.js` + `-pack3.js`: **330 eventos** en/es/pt (fr/id a ingles) + `game.html` (scripts tras core 32).
- Header: `juice-plus.js?v=4` marquesina `#flTicker` derecha->izquierda (sin reset si no cambian titulares; sigue con reduced-motion) + contador de banco animado via `window.FL_MONEY_WRITE`; `01-setup-and-stats.js?v=3` expone el hook; `style/everlife-hud.css?v=10` ya no apaga el ticker.
- Tests: `dev/everlife_events_test.js` (330/330, 491 iconos) y `dev/everlife_engine_test.js` (330 disparados, 1344 elecciones, max 5/ano) → `TODO OK`.
- **Pendiente:** i18n fr/id (freebuff) y navegador (ticker, contador, cadencia 2-4+1).

## Campus Life reubicado; batches descartados (2026-12-08, sin commit, solo Node, NO visto en navegador)
- `mod/content-packs/campus-life.js?v=2`: **Campus Life** solo en **School > Activities** (fila insertada tras Activities en `openCollege`). Sin filas en Education, Activities ni Special Careers.
- `mod/content-packs/creator-economy.js` eliminado y su entrada borrada de `content-packs.js`; `game.html` sube `content-packs.js?v=46`.
- `node --check` OK en campus y content-packs; smoke Node confirma fila en School, sin fila en Activities y apertura del menu. Falta playtest visual.
- **Siguiente:** esperar instrucciones pequenas del usuario; no continuar con los batches 3-6 del plan anterior.

## UI ticker + contadores de dinero (2026-12-09, sin commit, solo Node, NO visto en navegador)
- `unsorted/juice-plus.js?v=5`: marquesina `#flTicker` rehecha con una sola copia de cada titular, arranque fuera del borde derecho, salida por la izquierda, duracion calculada por ancho (`--tk-dur`, velocidad constante), fade en bordes, pausa al hover y fallback estatico con reduced-motion. Mantiene el badge NEWS y el click para abrir la lista.
- Contadores: `FL_MONEY_WRITE` y el nuevo `FL_CASH_WRITE` usan tweens independientes por contador (rAF, 500-900 ms, ease-out). Suman desde el valor mostrado, cancelan el frame anterior, aterrizan en el valor exacto, comparan el target anterior para decidir verde/rojo con clases `fl-money-up/down`; sin pulso al cargar; reduced-motion hace snap.
- `scripts/core/01-setup-and-stats.js?v=4`: el cash ahora pasa por `window.FL_CASH_WRITE` cuando existe (fallback al texto directo). No cambian calculos, estado ni guardado.
- Tests: `node --check` OK en juice-plus y core 01; smoke Node con DOM falso (sin pulso inicial, subida/bajada, cash independiente, cambio rapido, reduced-motion, valores exactos, ticker) OK; `everlife_events_test` 330/330 + `TODO OK`; `everlife_engine_test` 330/1344 + `TODO OK`; `hard_money_test` 16/16; `money_guard_test` TODO OK.
- **Pendiente:** playtest visual en navegador (ticker y contadores). No se toco Campus Life ni Creator Economy.

## Target (claude edit): ticker + money v10 exacto (2026-12-09, browser verificado)
- `unsorted/juice-plus.js?v=10` + `game.html`: ticker v8 intacto (120 px/s, `--tk-start`, una copia de cada titular, override de Lux). Los contadores usan `usd(v)`, la misma conversion/simbolo que la pantalla de banco, y muestran el saldo exacto con separadores/decimales; CSS `white-space:nowrap` + numeros tabulares. Se elimino el compacto de Lux (`$1.5M`) porque redondeaba `₩1,495,308.91` a `₩1.5M` y no coincidia con el banco (reporte KR).
- Lux "Native currency header fix" reescribia `#money`/`#cash` cada 400 ms y en cada mutacion. El guard de `Node.prototype.nodeValue` bloquea escrituras externas a esos dos nodos siempre que exista `FL_MONEY_WRITE` (no solo durante el RAF), asi Lux ya no restaura el compacto al terminar el contador; el contador escribe sobre el text node existente para no crear childList. No se toco Lux, estado ni calculos.
- Verificado en Chrome headless a 884px: ticker 962px/120px/s, nuevo titular primero; banco/cash exactos e iguales a `usd()` en KR (`₩1,495,308.91`, `₩1.1B`, `₩2.1B`, `₩2.1T`), US (`$11.9M`), con savings (header = checking + savings), sin overflow; animacion, direcciones opuestas, rapido y cero OK; Lux mantiene `data-lux72-ticker-hidden` pero CSS muestra el ticker.
- Errores de consola solo preexistentes (regex i18n, activacion Lux, 404 de family1800s). Pendiente: arrastre nativo de ventana y hover pausa no verificables headless. No commit.

## Target (claude edit): fama unificada (2026-12-09, browser verificado)
- Nuevo `unsorted/fame-core.js?v=1` (`window.FL_FAME`): calcula el maximo finito 0-100 entre `state.art.fame` y la fama de las carreras (`futbol`, `nba`, `nfl`, `track`, `serial`, inventos, etc.), `state.nba.after.analyst.fame` y el piso familiar; `sync()` normaliza `state.art` en cada `renderStats()` (cero NaN, `fameOn` coherente) y `add()` centraliza subidas/bajadas.
- `game.html`: carga `fame-core.js` antes de core 01. `01-setup-and-stats.js`: la barra Fame usa `FL_FAME`, siempre muestra un numero (100% max), actualiza `.phone.famous` y mantiene un solo `#flFameL`.
- `game-features-v2.js`: Celebrity Life, libros, entrevistas, comerciales y photoshoots usan la fama global; `10-social-accounts.js`: signup, verificacion, fans anuales y views de posts escalan con la fama maxima (post a 100% rinde decenas de miles de views aunque la cuenta sea nueva); `12-account-security.js` tambien usa la fama global.
- `auctions.js`: `fameOf()` usa `FL_FAME`; la coleccion de arte ya no pisa `state.art` (si era array se mueve a `state.artCollection`). Tambien usan la fama global dating, muerte/cemetery, saves, eventos, mail y rich-life.
- Verificado en Chrome headless: futbol 100 -> barra 100% sin NaN, `state.art` sincronizado y Celebrity Life abre; post con fama 100 ~240k views vs 4 sin fama; array de subasta migra sin perder la coleccion; `node --check` OK. Errores de consola solo preexistentes. No commit.
