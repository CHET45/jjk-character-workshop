import{_ as e,a as t,c as n,d as r,f as i,h as a,i as o,l as s,m as c,n as l,o as u,p as d,r as f,s as p,t as m,u as h}from"./index-Al4P5OEl.js";var g={projectile:`dur + fade`,beam:`dur`,slash:`dur`,burst:`max(dur, scorch)`,particles:`dur`,area:`dur`,dome:`dur`,shape:`dur`,light:`dur`,aura:`dur`,strike:`windup + lunge + recoil`,react:`dur`,dash:`dur + ghostFade`,banner:`dur`,text:`dur`,flash:`dur`,shake:`dur`,grade:`dur`,sound:`dur, else the length of the preset`,beat:`0`,code:`dur of the block, within the range of its effect`},_={projectile:`dur (arrival)`,beam:`min(extend, dur) (the front reaches the end)`,shape:`min(in, dur) (fully appeared)`,strike:`windup + lunge (contact)`,dash:`dur (arrival)`},v={projectile:`a draw each for the head (unless shape is none), the trail, the glow and the sparks; sparks particles; one light with light`,beam:`one draw, two more with ends; one light with light`,slash:`one draw, one more with glow`,burst:`one draw, one more each for sparks, scorch and glow; sparks particles; one light with light`,particles:`one draw; count particles`,area:`one draw`,dome:`two draws, one more and 64 particles when it shatters`,shape:`one draw, one more each for glow and shatter; 24 particles when it shatters`,light:`one light`,aura:`a draw each for shell, ring, motes and glow; motes particles`,strike:`one draw unless swing is none`,react:`one draw with flash`,dash:`a draw for the trail, one per ghost, one for the puffs; 32 particles with puff`,banner:`nothing in the world`,text:`nothing in the world`,flash:`nothing in the world`,shake:`nothing in the world`,grade:`nothing in the world`,sound:`one voice`,beat:`nothing`,code:`fixed by the effect`},y=e=>e.replace(/\|/g,`\\|`),b=e=>e===null?`auto`:typeof e==`string`?`\`${JSON.stringify(e)}\``:`\`${String(e)}\``;function x(e){switch(e.kind){case`num`:return`${e.int?`integer`:`number`}${e.area?` or "area"`:``}`;case`bool`:return`flag`;case`enum`:return`option`;case`color`:return`colour`;case`text`:return`text`;case`anchor`:return`anchor`}}function S(e){switch(e.kind){case`num`:return`${e.min}..${e.max}${e.unit?` ${e.unit}`:``}`;case`bool`:return`true, false`;case`enum`:return e.options.join(`, `);case`color`:return`#rrggbb, $name`;case`text`:return`${e.min}..${e.max} characters`;case`anchor`:return`${e.allow.join(`, `)}; part ${e.part}${e.figure?`; a figurine`:``}${e.latch?`; fixed at the start`:``}`}}function C(e){let t=Object.keys(e);return t.length===0?[`No parameters.`]:[`| parameter | type | range | default | description |`,`|---|---|---|---|---|`,...t.map(t=>{let n=e[t];return`| \`${t}\` (${y(n.label)}) | ${x(n)} | ${y(S(n))} | ${y(b(n.def))} | ${y(n.doc)} |`})]}function w(e,t){let n=t.hit?`start, hit, end; hit = start + ${_[e]??`its hit offset`}`:`start, end`,r=[`id`,`at`,`off`,`note`,...t.multi?[`repeat`,`every`,`stagger`]:[],...t.sfxAt===`none`?[]:[`sfx`]];return[`### \`${e}\` — ${t.label}`,``,y(t.doc),``,`- Layer: ${t.layer}${t.info?`; plays even when effects are switched off`:``}.`,`- Events: ${n}.`,`- \`sfx\` plays: ${t.sfxAt===`none`?`not accepted`:`at ${t.sfxAt}`}.`,`- Repeat and fan-out: ${t.multi?`yes`:`no`}. Common keys: ${r.join(`, `)}.`,`- Life of one instance: ${g[e]}.`,`- Cost of one instance: ${v[e]}.`,``,...C(t.params),``,`Example:`,``,"```json",t.example,"```",``]}function T(e,t){let n=`${t.cost.draws} draws, ${t.cost.particles} particles, ${t.cost.lights} lights, ${t.cost.voices} voices`;return[`### \`${e}\` — ${t.label}`,``,y(t.doc),``,`- \`dur\`: ${t.dur[1]}..${t.dur[2]} s, default ${t.dur[0]}.`,`- Cost: ${n}.`,...t.lasting?['- `lasts` (optional): after a real cast (not a preview) the effect stays on the figurine `on` names, past `dur`, and every screen, a late one too, plays its loop. `{ "until": "turn" }` (the default) keeps it for `"turns"` rounds of the table (1..10, default 1), the round of the cast counted, and «Следующий раунд» of the GM counts them; `"until": "gm"` keeps it until it is taken off. `"turns": 2` lasts the round of the cast and the next (an ability with `does` `extend` can renew it). The GM, and the owner of the bearer or of the caster, can take it off early. `"defense"`: what Защита shows added while it lasts, a whole number -10..10 or `"ce"` (the modifier of the stat of cursed energy of its bearer); the sheet itself never changes. `"count"`: a short name (up to 24 characters) for an effect that counts its rounds of activity instead of an end, its chip reading «Молитва: 3-й раунд» (usually with `"until": "gm"`); `"stages"`: up to 8 lines of what it has reached, line N shown in its details from its N-th round on, the last one staying. The effect of a hidden figurine, and one of a cast only the GM saw, never reach players.']:[],``,...C(t.params),``,`Example:`,``,"```json",t.example,"```",``]}function E(){let t=r,o=h;return`${[`<!-- written by tools/abilities.mjs docs; do not edit -->`,``,`# Fx reference`,``,"Catalogue version 1. Every block, parameter and limit the checker knows, written from the registry in `shared/fx/`.",``,`## The language`,``,`- **Units.** Lengths in feet, times in seconds, angles in degrees; the runtime works in metres and radians. 1 ft = 0.3048 m.`,'- **`at`.** Seconds from the start of the cast, or `"<id>.<event>"` with an optional `+s` or `-s`, such as `"shot.hit+0.1"`. Events: `start`; `hit` on the blocks that have one; `end`, the end of the last instance. Forward references are fine; an unknown id, a missing event, a cycle and a start below zero are errors.',`- **Instances.** A block makes F × R instances: R is \`repeat\` (blocks that repeat), F the number of figurines in \`targets\` when one of its anchors is \`targets\`, else 1. Instance (f, r) starts at start + r × every + f × stagger. \`every\` defaults to ${p.every} s and \`stagger\` to ${p.stagger} s. With no target a fan-out block makes no instance and keeps its events. \`off: true\` keeps the events and draws nothing.`,"- **Rhythm by copy.** A block that must keep step with a repeated or fanned-out block starts at its event and copies its `repeat`, `every` and `stagger`.",`- **Anchors.** \`"<base>"\`, \`"<base>.<part>"\`, or \`{ "at": "<base>.<part>", "offset": [right, up, forward] }\` in feet (each within ±60). Bases: caster, target (what was aimed at), targets (each affected figurine), point, area (seeded points inside the aimed shape, one per repeat), path (points from the caster to the point). Parts: ${n.join(`, `)}.`,"- **Palette.** A colour is `#rrggbb` in lower case or `$name`. `$main` is the palette entry `main`, else the icon colour; other names come from `fx.palette`. `color2` left out lets the style choose.",`- **Styles.** ${a.join(`, `)}.`,`- **Easings.** ${i.join(`, `)}.`,"- **Common keys.** `type`, `id` (`^[a-z][a-z0-9-]{0,23}$`, unique), `at`, `off`, `note` (up to 120 characters, never sent to players); on blocks that repeat also `repeat` (1..24), `every` (0..5 s), `stagger` (0..2 s); `sfx` where the block plays one. A code block has `effect`, `dur` and `params` instead of parameters, and `lasts` when its effect can last on a figurine.","- **Text.** `{name}` is the ability's name and `{caster}` the caster's; both are filled in before a cast is sent.",``,`## Limits`,``,`- fx as JSON: at most ${e.fxBytes} bytes (it travels in every cast).`,`- Blocks: 1..${s.blocks}; \`repeat\` at most ${s.repeat}; palette at most ${s.palette} names; code blocks at most ${s.codeBlocks}, their \`params\` at most ${s.codeParamsBytes} bytes.`,`- In the worst case (${e.castTargets} targets for an ability with an area): at most ${s.instances} instances, ${s.duration} s, ${s.peakDraws} draw calls and ${s.peakParticles} particles alive at once. More than ${s.peakLights} lights or ${s.peakVoices} sounds at once is a warning.`,`- At most ${s.flashesPerSecond} bright flashes (mode fade or impact with power above 0.3) starting within one second; an impact flash lasts at most ${s.impactSeconds} s; shakes add up to at most ${s.shakeSeconds} s.`,`- A cast fans out over at most ${e.castTargets} figurines and starts ${e.castLeadMs} ms after it was requested.`,``,`## Blocks`,``,...Object.keys(t).flatMap(e=>w(e,t[e])),`## Sounds`,``,`| sound | length |`,`|---|---|`,...d.map(e=>`| \`${e}\` | ${c[e]} s |`),``,"crackle, charge, hum and rumble stretch to the `dur` of a sound block.",``,`## Code effects`,``,...Object.keys(o).flatMap(e=>T(e,o[e]))].join(`
`).trimEnd()}\n`}var D=`https://chet45.github.io/jjk-character-workshop/`;function O(){return`# Инструкция для ИИ: как править персонажа из архива .jjk.zip

Этот текст для ИИ (ChatGPT, Claude и других), которого игрок просит поправить своего персонажа для настольной игры
по JJK и D&D. Персонаж хранится в архиве \`<id>.jjk.zip\`. Игрок даст тебе из него файл \`character.json\` (или весь архив)
и скажет, что поменять. Твоя задача — вернуть \`character.json\` целиком, с этой правкой и без лишних изменений.

## Главные правила

1. Верни \`character.json\` целиком, строгим JSON в UTF-8. Без комментариев, без висячих запятых, без сокращений вроде «...остальное без изменений».
2. Меняй только то, о чём просили. Порядок и значения остальных полей не трогай.
3. Не меняй \`format\`, \`version\`, \`character.id\`, \`character.owner\`, \`character.kind\`, \`character.unique\`.
4. Картинки и модели лежат в архиве отдельными файлами в папке \`media/\`. Их не трогай и не пересоздавай.
   Не меняй список \`media\` и id картинок и моделей (\`portrait\`, \`look.model\`, \`look.image\`, \`things[].model\`
   и другие ссылки на \`media\`). Новую картинку или модель игрок добавит сам в мастерской.
5. Не меняй \`id\` существующих способностей, вещей и элементов листа. Новому элементу дай новый id: латиница в нижнем регистре,
   цифры и дефис, до 40 знаков, например \`atk-katana\`. Внутри одного списка id не повторяются.
6. Если поле непонятно — оставь его как есть.
7. Если не уверен, что правка пройдёт проверку, скажи об этом игроку. Игрок откроет файл в мастерской
   (${D}): она примет и весь архив, и один \`character.json\` поверх открытого
   персонажа, и покажет ошибки, если они есть.

## Устройство архива

\`\`\`
character.json            лист, способности, вещи
media/<id>                картинки (png, jpg, webp) и модели (glb); имя файла — id из списка media
ИНСТРУКЦИЯ-ДЛЯ-ИИ.md      этот текст
\`\`\`

\`character.json\`:

\`\`\`json
{
  "format": "jjk-character",
  "version": 2,
  "character": { … лист персонажа … },
  "abilities": [ { … способность … } ],
  "media": [ { "id": "29f1280f86439ee5416b.png", "name": "портрет.png" } ],
  "statLabels": ["Сила", "Ловкость", "Телосложение", "Интеллект", "Мудрость", "Харизма"],
  "things": [ { … вещь для Созидания … } ]
}
\`\`\`

Пределы: архив до ${o(f.file)}, все файлы \`media/\` вместе до ${o(f.assets)}, одна картинка
до ${o(f.image)}, одна модель GLB до ${o(f.model)}.

## Лист: \`character\`

- \`name\`, \`subtitle\` — имя и строка под ним.
- \`level\` (1–20), \`class\`, \`origin\`, \`profession\` — уровень, класс, происхождение, профессия (строки).
- \`stats\` — ровно шесть целых чисел в порядке \`statLabels\`. Индекс характеристики везде: 0 Сила, 1 Ловкость,
  2 Телосложение, 3 Интеллект, 4 Мудрость, 5 Харизма.
- \`ceAbility\` — индекс характеристики проклятой энергии (0–5) или \`null\`.
- \`speed\` — скорость в футах.
- \`vitals\` — \`hp\`, \`hpMax\`, \`hpTemp\` и \`counters\` (счётчики: \`id\`, \`name\`, \`cur\`, \`max\` или \`null\`,
  \`reset\`: \`"none"\`, \`"short"\` или \`"long"\`, \`pinned\`: показывать на панели).
- \`saves\` — шесть чисел владения спасбросками: 0 нет, 1 владение, 2 компетентность.
- \`skills\` — владение навыками, \`{ "<id навыка>": 1 }\`. Id навыков: ${u.map(e=>`\`${e.id}\``).join(`, `)}.
- \`customSkills\` — свои навыки: \`id\`, \`name\`, \`stat\` (индекс), \`prof\` (0–2).
- \`attacks\` — атаки: \`id\`, \`name\`, \`stat\` (индекс или \`null\`), \`prof\` (true/false), \`hit\` (добавка к попаданию),
  \`damage\` (формула вроде \`"1d8+3"\`), \`range\` (текст вроде \`"30/120 фт"\`), \`note\`, \`bonuses\`.
- \`features\` — особенности: \`id\`, \`name\`, \`source\` (\`class\`, \`origin\`, \`feat\`, \`profession\`, \`oath\`, \`other\`),
  \`when\` (\`passive\`, \`action\`, \`bonus\`, \`reaction\`), \`text\`, \`counter\` (id счётчика или \`null\`), \`bonuses\`.
- Бонус: \`{ "to": "<цель>", "ref": null, "n": 1, "stat": null }\`. Цели: \`defense\`, \`hpMax\`, \`speed\`, \`initiative\`,
  \`save\`, \`skill\`, \`passive\`, \`ceDc\`, \`ceAttack\`, \`hit\`. \`ref\` уточняет только \`save\` (индекс \`"0"\`–\`"5"\`),
  \`skill\` (id навыка или \`custom.<id>\`) и \`hit\` (id атаки); у остальных \`null\`. \`stat\` — индекс характеристики,
  чей модификатор прибавить, или \`null\`.
- \`overrides\` — числа, заданные вручную вместо расчёта. Не добавляй их без просьбы игрока: лист всё считает сам.
- \`wealth\` — уровень достатка 0–6 или \`null\`.
- \`bio\` — блоки «О себе»: \`id\`, \`title\`, \`text\`, \`vis\` (\`"me"\` только владелец, \`"gm"\` владелец и ведущий, \`"party"\` все).
- \`sections\` — свои разделы листа.
- \`records\` — записи: инвентарь, страницы. У каждой записи своя видимость; не делай её шире без просьбы игрока.
- \`abilities\` — порядок id способностей на панели. Каждый id должен быть в массиве \`abilities\` файла.
- \`defense\` — итоговая Защита (10 + модификатор Ловкости + бонусы); стол пересчитает её сам, менять не нужно.

## Способность: элемент \`abilities\`

Карточка: \`id\`, \`name\`, \`icon\` (\`glyph\` — один-два знака, \`color\` — \`#rrggbb\`; по желанию \`frame\` — рамка: technique,
attack, reaction, domain, curse, state или support — и \`svg\` — рисунок из фигур SVG в квадрате 64×64 без обёртки \`<svg>\`,
главное в середине 14…50, \`currentColor\` — цвет значка, атрибуты в одинарных кавычках, без текста, \`style\`, ссылок и картинок),
\`description\` (своими словами,
без чисел урона), \`cost\` (подпись цены, например \`"2 ПЭ, действие"\`), \`range\` (футы или \`null\`), \`target\`.

\`target.kind\` и область \`target.area\`:

| kind | area | что выбирают | range |
|---|---|---|---|
| \`self\` | нет или \`circle\` | ничего | \`null\` |
| \`token\` | нет или \`circle\` | фигурку | футы |
| \`point\` | нет, \`circle\` или \`rect\` | точку на земле | футы |
| \`direction\` | обязательно \`cone\` или \`line\` | направление | \`null\` |

Область: \`{ "shape": "circle", "radius": 10 }\`, \`{ "shape": "cone", "length": 15, "angle": 60 }\`,
\`{ "shape": "line", "length": 30, "width": 5 }\`, \`{ "shape": "rect", "length": 10, "width": 10 }\`.
\`"relocate": "caster"\` в \`target\` переносит персонажа к цели; тогда в анимации нужен ровно один блок \`dash\`.

Необязательные поля:
- \`roll\` — броски при применении: \`hit\` (формула или \`"ce"\` — Атака ПЭ листа), \`damage\` (формула),
  \`attack\` (список id атак листа), \`doubles\`, \`near\` (обычная дистанция в футах; дальше — с помехой).
- \`choice\` — сколько потратить перед прицелом: \`{ "kind": "energy", "counter": "<id счётчика>", "min": 1, "max": "ce" }\`,
  можно \`area\`, \`height\`, \`hp\` — прирост за очко.
- \`does\` — что меняется на столе: \`{ "kind": "swap", "at": 0.2 }\`, \`{ "kind": "charge" }\`,
  \`{ "kind": "extend", "of": "<id>", "turns": 2 }\`, \`{ "kind": "end", "of": "<id>" }\`,
  \`{ "kind": "state", "state": "<id>", "n": "up", "max": 3 }\`, \`{ "kind": "summon", "char": "<id>", "at": 0.5 }\`
  (фигурка спутника того же владельца выходит на сцену), \`{ "kind": "dismiss", "char": "<id>" }\` (уходит со сцены).

Поля, которые ставит ведущий (\`status\`, \`approvedTag\`, \`remarks\`, \`castBy\` и другие), не трогай.

## Вещи для Созидания: \`things\`

Вещи, которые персонаж с техникой Созидания может создавать: весь каталог кампании и свои вещи игрока. Ведущий
проверяет каждую новую или изменённую вещь. Изменённая вещь каталога после проверки заменяет прежнюю у всех, новая
появляется в каталоге. Вещей не больше 200. Вещь, которую ты не менял, оставь в файле как есть.

\`\`\`json
{ "id": "lom", "name": "Лом", "kind": "Инструменты", "note": "Тяжёлый стальной лом.",
  "model": "6048395204955a4a2567.glb", "height": 1.1, "yaw": 0,
  "collide": [ { "kind": "box", "size": [0.12, 1.1, 0.04], "at": [0, 0, 0], "color": "#8a8a8a" } ],
  "hp": 10, "tough": 2, "tier": 2 }
\`\`\`

- \`kind\` — раздел каталога, одно из: ${t.join(`, `)}.
- \`tier\` — сложность (к цене в проклятой энергии стол сам прибавляет надбавку за размер, 0–3): ${l.map((e,t)=>`${t+1} ${e}`).join(`, `)}.
- Каждая вещь — модель GLB. Вещей из простых фигур (\`shape\`) больше нет: с таким полем файл не примут.
- \`model\` — id модели GLB из списка \`media\`. Модель загружает игрок в мастерской; ты её не меняй.
- \`height\` — высота модели в метрах (от 0.05 до ${e.shapeSize}); \`yaw\` — поворот: 0, 90, 180 или 270.
- \`collide\` — невидимые части, о которые на столе спотыкаются фигурки; модель даёт только вид. Мастерская сама меряет
  по модели одну коробку при каждой смене модели, высоты или поворота, так что не трогай это поле.
  Если всё же правишь: от 1 до ${e.shapeParts} частей \`box\` (\`size\` [ширина, высота, глубина], \`at\` — середина нижней грани,
  \`ry\` — поворот вокруг вертикали в радианах), \`cyl\` (\`r\`, \`h\`, \`at\` — середина низа) или \`ball\` (\`r\`, \`at\` — центр),
  у каждой \`color\` "#rrggbb" (его не видно). Метры, y вверх, начало в середине основания, перед вдоль +z; части
  поворачиваются вместе с вещью, но не с \`yaw\` модели. Без \`collide\` вещь — столбик шириной 0,6 высоты.
- \`hp\` — хиты вещи (0 — хитов нет, урон её не ломает); \`tough\` — прочность: самый слабый удар, который её повреждает.
- \`note\` — что это за вещь, глазами персонажа, без цифр.
- Не пиши \`dc\` и \`defects\`: Сл проверки и таблицу дефектов ставит ведущий. С ними файл не примут.

## Анимация: \`fx\`

\`fx\` — это \`{ "blocks": [ … ], "palette": { … } }\`. Каждый блок — объект с \`type\` и параметрами из справочника ниже.

- Длины в футах, время в секундах, углы в градусах.
- Связывай блоки событиями, а не вычисленными секундами: дай блоку \`"id": "shot"\`, а следующему —
  \`"at": "shot.hit"\` (или \`"shot.hit+0.1"\`). События: \`start\`, \`hit\` (у блоков, где он есть), \`end\`.
- Блоки, которые повторяются вместе, копируют друг у друга \`repeat\`, \`every\` и \`stagger\`.
- Не пиши параметр, если подходит значение по умолчанию.
- \`id\` давай только блоку, на который ссылаются.
- Цвета: \`#rrggbb\` в нижнем регистре или \`$имя\` из \`palette\`; \`$main\` — цвет значка.
- Не добавляй блоки \`code\` с эффектами, которых нет в справочнике.

Ниже — полный справочник блоков, параметров и пределов (на английском, его пишет сама программа проверки).

---

`}function k(){let e=E().replace(/^<!--[^\n]*-->\n+/,``);return`${O()}${e.endsWith(`
`)?e:`${e}\n`}`}export{m as AI_GUIDE_NAME,k as aiGuide};