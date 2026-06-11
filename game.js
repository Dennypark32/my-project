"use strict";

// ================= 基本定数 =================
const TILE = 32;
const MAP = [
  "MMMMMMMMMMMMMMMMMMMM",
  "M....TT.....~~...T.M",
  "M.C......T..~~..TT.M",
  "M........T..~~.....M",
  "M..T........~~..MM.M",
  "M..TT....T..==..MD.M",
  "M.....T.....~~..MM.M",
  "M.T.........~~.....M",
  "M.T....TT...~~..T..M",
  "M....T......~~.TT..M",
  "M.....T..MM.~~.....M",
  "M..T.....MM.~~..T..M",
  "M........MM.~~.....M",
  "MMMMMMMMMMMMMMMMMMMM",
];
const MAP_W = 20, MAP_H = 14;
const START_X = 2, START_Y = 3;

// レベルテーブル（index = レベル-1）
const LV_TABLE = [
  { exp: 0,   hp: 15, mp: 0,  atk: 6,  def: 4 },
  { exp: 6,   hp: 22, mp: 0,  atk: 8,  def: 6 },
  { exp: 15,  hp: 27, mp: 8,  atk: 11, def: 8 },
  { exp: 30,  hp: 34, mp: 12, atk: 14, def: 11 },
  { exp: 55,  hp: 42, mp: 16, atk: 18, def: 14 },
  { exp: 90,  hp: 50, mp: 22, atk: 22, def: 17 },
  { exp: 140, hp: 58, mp: 28, atk: 26, def: 21 },
  { exp: 200, hp: 68, mp: 34, atk: 30, def: 25 },
  { exp: 280, hp: 78, mp: 42, atk: 35, def: 29 },
  { exp: 380, hp: 90, mp: 50, atk: 40, def: 34 },
];
const MAX_LV = LV_TABLE.length;

const SPELLS = [
  { name: "ホイミ",   lv: 3, mp: 3, type: "heal", min: 20, max: 30, field: true },
  { name: "ギラ",     lv: 5, mp: 4, type: "dmg",  min: 15, max: 25 },
  { name: "ベギラマ", lv: 8, mp: 7, type: "dmg",  min: 35, max: 50 },
];

// ================= ドット絵 =================
const HERO_ART = [
  "..OOOO..",
  ".OOOOOO.",
  ".FKFFKF.",
  "..FFFF..",
  ".BBBBBB.",
  "B.BBBB.B",
  "..BBBB..",
  "..G..G..",
];
const HERO_PAL = { O: "#e07820", F: "#f0c090", K: "#000", B: "#3050d0", G: "#704020" };

const SLIME_ART = [
  "................",
  "................",
  "......BBBB......",
  ".....BBBBBB.....",
  "....BBBBBBBB....",
  "....BBBBBBBB....",
  "...BBBBBBBBBB...",
  "...BWWBBBBWWB...",
  "...BWKBBBBKWB...",
  "..BBBBBBBBBBBB..",
  "..BBBBBBBBBBBB..",
  "..BBKKBBBBKKBB..",
  "..BBBKKKKKKBBB..",
  "...BBBBBBBBBB...",
  "....DDDDDDDD....",
  "................",
];
const SLIME_PAL = { B: "#3b8bff", D: "#1f57c4", W: "#fff", K: "#000" };

const CROW_ART = [
  "................",
  "..P..........P..",
  ".PP....PP....PP.",
  ".PPP..PPPP..PPP.",
  ".PPPPPPPPPPPPPP.",
  "..PPPPPPPPPPPP..",
  "...PPPWPPWPPP...",
  "...PPPKPPKPPP...",
  "....PPPYYPPP....",
  ".....PYYYYP.....",
  ".....PPPPPP.....",
  "......PPPP......",
  ".......PP.......",
  "......Y..Y......",
  "......Y..Y......",
  "................",
];
const CROW_PAL = { P: "#6a3fc0", W: "#fff", K: "#000", Y: "#f0a020" };

const GHOST_ART = [
  "................",
  "......GGGG......",
  ".....GGGGGG.....",
  "....GGGGGGGG....",
  "....GGGGGGGG....",
  "...GGKGGGGKGG...",
  "...GGGGGGGGGG...",
  "...GGGKKKKGGG...",
  "...GGKGGGGKGG...",
  "...GGGGGGGGGG...",
  "...GGGGGGGGGG...",
  "...GGGGGGGGGG...",
  "...GG.GGG.GG....",
  "...G...G...G....",
  "................",
  "................",
];
const GHOST_PAL = { G: "#e0e0ee", K: "#202030" };

const SKEL_ART = [
  "......WWWW......",
  ".....WWWWWW.....",
  ".....WKWWKW.....",
  ".....WWWWWW.....",
  "......WKKW......",
  "......W..W......",
  ".....WWWWWW.....",
  "....W.WWWW.W....",
  "....W.WWWW.W....",
  "....W..WW..W....",
  "......WWWW......",
  ".....W....W.....",
  ".....W....W.....",
  "....WW....WW....",
  "................",
  "................",
];
const SKEL_PAL = { W: "#e8e0d0", K: "#000" };

const MAGE_ART = [
  ".......HHH......",
  "......HHHHH.....",
  ".....HHHHHHH....",
  "....HHHHHHHHH...",
  "......FFFFF.....",
  "......FKFKF.....",
  "......FFFFF.....",
  ".....RRRRRRR.S..",
  "....RRRRRRRRRS..",
  "...RRRRRRRRR.S..",
  "...RRRRRRRRR.S..",
  "...RRRRRRRRR.S..",
  "....RRRRRRR..S..",
  "....RR...RR..S..",
  "................",
  "................",
];
const MAGE_PAL = { H: "#552a9a", F: "#e8b888", K: "#000", R: "#8a2a6a", S: "#a06a30" };

const MAOU_ART = [
  "..H..........H..",
  ".HH..........HH.",
  ".HPP........PPH.",
  "..PPP......PPP..",
  "..PPPPPPPPPPPP..",
  ".PPPPPPPPPPPPPP.",
  ".PPWWPPPPPPWWPP.",
  ".PPWKPPPPPPKWPP.",
  ".PPPPPPPPPPPPPP.",
  ".PPPKKKKKKKKPPP.",
  "..PPPPPPPPPPPP..",
  ".RRPPPPPPPPPPRR.",
  ".RRRPPPPPPPPRRR.",
  ".RR..PPPPPP..RR.",
  ".....PP..PP.....",
  "....PPP..PPP....",
];
const MAOU_PAL = { H: "#ffd040", P: "#8a30a8", W: "#fff", K: "#000", R: "#c03030" };

// ================= モンスター =================
const ENEMIES = {
  slime: { name: "スライム",   hp: 8,   atk: 5,  def: 3,  exp: 2,  gold: 3,  art: SLIME_ART, pal: SLIME_PAL },
  crow:  { name: "おおがらす", hp: 14,  atk: 9,  def: 4,  exp: 4,  gold: 6,  art: CROW_ART,  pal: CROW_PAL },
  ghost: { name: "ゴースト",   hp: 20,  atk: 13, def: 6,  exp: 9,  gold: 12, art: GHOST_ART, pal: GHOST_PAL },
  skel:  { name: "がいこつ",   hp: 30,  atk: 19, def: 10, exp: 16, gold: 22, art: SKEL_ART,  pal: SKEL_PAL },
  mage:  { name: "まどうし",   hp: 36,  atk: 22, def: 12, exp: 28, gold: 40, art: MAGE_ART,  pal: MAGE_PAL,
           magic: { name: "ギラ", min: 10, max: 16, rate: 0.4 } },
  maou:  { name: "まおう",     hp: 130, atk: 36, def: 22, exp: 0,  gold: 0,  art: MAOU_ART,  pal: MAOU_PAL,
           magic: { name: "ベギラマ", min: 20, max: 30, rate: 0.35 }, boss: true },
};

// ================= DOM =================
const cv = document.getElementById("screen");
const ctx = cv.getContext("2d");
const gameEl = document.getElementById("game");
const statusWin = document.getElementById("statusWin");
const enemyWin = document.getElementById("enemyWin");
const menuWin = document.getElementById("menuWin");
const msgWin = document.getElementById("msgWin");
const msgText = document.getElementById("msgText");

const show = (el) => el.classList.remove("hidden");
const hide = (el) => el.classList.add("hidden");
const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));

// ================= ゲーム状態 =================
// state: 'title' | 'field' | 'menu' | 'msg' | 'ending'
let state = "title";
let battle = null;          // 戦闘中: { e: {...敵の現在値} }
let enemyVisible = true;
let grace = 2;              // エンカウントしない猶予歩数

const player = {
  name: "ゆうしゃ",
  lv: 1, exp: 0, gold: 30, herbs: 3,
  hp: 15, maxHp: 15, mp: 0, maxMp: 0, atk: 6, def: 4,
  x: START_X, y: START_Y,
};

function applyLevel(lv) {
  const t = LV_TABLE[lv - 1];
  player.lv = lv;
  player.maxHp = t.hp; player.maxMp = t.mp;
  player.atk = t.atk; player.def = t.def;
}

function learnedSpells() {
  return SPELLS.filter((s) => player.lv >= s.lv);
}

// ================= 描画 =================
function drawSprite(art, pal, x, y, scale) {
  for (let r = 0; r < art.length; r++) {
    const row = art[r];
    for (let c = 0; c < row.length; c++) {
      const ch = row[c];
      if (ch === ".") continue;
      ctx.fillStyle = pal[ch] || "#f0f";
      ctx.fillRect(x + c * scale, y + r * scale, scale, scale);
    }
  }
}

function drawTile(t, x, y) {
  const px = x * TILE, py = y * TILE;
  if (t === "~" || t === "=") {
    ctx.fillStyle = "#2a5cc8";
    ctx.fillRect(px, py, TILE, TILE);
    ctx.fillStyle = "#5b8de0";
    for (let i = 0; i < 3; i++) {
      const wy = py + 5 + i * 10 + ((x + y) % 2) * 2;
      ctx.fillRect(px + 3, wy, 10, 2);
      ctx.fillRect(px + 18, wy + 4, 10, 2);
    }
    if (t === "=") {
      ctx.fillStyle = "#9a6a34";
      ctx.fillRect(px, py + 4, TILE, 24);
      ctx.fillStyle = "#7a5228";
      for (let i = 0; i < 4; i++) ctx.fillRect(px + i * 8 + 6, py + 4, 2, 24);
    }
    return;
  }
  // 草地ベース
  ctx.fillStyle = "#4aa83e";
  ctx.fillRect(px, py, TILE, TILE);
  ctx.fillStyle = "#3c8c32";
  const h = (x * 73 + y * 131) % 97;
  ctx.fillRect(px + (h % 24) + 2, py + ((h * 7) % 24) + 2, 3, 3);
  ctx.fillRect(px + ((h * 13) % 24) + 2, py + ((h * 29) % 24) + 2, 3, 3);

  if (t === "T") {
    ctx.fillStyle = "#1e6428";
    ctx.beginPath();
    ctx.moveTo(px + 16, py + 2);
    ctx.lineTo(px + 28, py + 22);
    ctx.lineTo(px + 4, py + 22);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "#6a4422";
    ctx.fillRect(px + 13, py + 22, 6, 8);
  } else if (t === "M") {
    ctx.fillStyle = "#8a6a3c";
    ctx.beginPath();
    ctx.moveTo(px + 16, py + 3);
    ctx.lineTo(px + 30, py + 29);
    ctx.lineTo(px + 2, py + 29);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "#cabb9a";
    ctx.beginPath();
    ctx.moveTo(px + 16, py + 3);
    ctx.lineTo(px + 21, py + 12);
    ctx.lineTo(px + 11, py + 12);
    ctx.closePath();
    ctx.fill();
  } else if (t === "C" || t === "D") {
    const body = t === "C" ? "#c8c8d0" : "#383040";
    const dark = t === "C" ? "#888898" : "#181020";
    const flag = t === "C" ? "#d02020" : "#a020d0";
    ctx.fillStyle = body;
    ctx.fillRect(px + 4, py + 12, 24, 17);
    for (let i = 0; i < 3; i++) ctx.fillRect(px + 4 + i * 9, py + 8, 6, 6);
    ctx.fillStyle = dark;
    ctx.fillRect(px + 13, py + 19, 6, 10);
    ctx.fillStyle = "#604020";
    ctx.fillRect(px + 15, py + 2, 2, 8);
    ctx.fillStyle = flag;
    ctx.fillRect(px + 17, py + 2, 8, 5);
  }
}

function renderField() {
  for (let y = 0; y < MAP_H; y++)
    for (let x = 0; x < MAP_W; x++) drawTile(MAP[y][x], x, y);
  drawSprite(HERO_ART, HERO_PAL, player.x * TILE, player.y * TILE, 4);
}

function renderBattle() {
  const boss = battle && battle.e.boss;
  // 空
  const sky = ctx.createLinearGradient(0, 0, 0, 280);
  if (boss) { sky.addColorStop(0, "#181030"); sky.addColorStop(1, "#403058"); }
  else { sky.addColorStop(0, "#4a90d8"); sky.addColorStop(1, "#a8d0f0"); }
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 640, 280);
  // 雲
  ctx.fillStyle = boss ? "#584878" : "#fff";
  [[90, 60], [300, 40], [500, 80], [180, 110]].forEach(([cx2, cy2]) => {
    ctx.beginPath();
    ctx.ellipse(cx2, cy2, 46, 14, 0, 0, Math.PI * 2);
    ctx.fill();
  });
  // 地面
  ctx.fillStyle = boss ? "#3a2a48" : "#4aa83e";
  ctx.fillRect(0, 280, 640, 168);
  ctx.fillStyle = boss ? "#2a1c38" : "#3c8c32";
  for (let i = 0; i < 40; i++) {
    const h = (i * 137) % 251;
    ctx.fillRect((h * 7) % 632, 286 + ((h * 13) % 156), 5, 3);
  }
  // 敵
  if (battle && enemyVisible) {
    drawSprite(battle.e.art, battle.e.pal, (640 - 128) / 2, 150, 8);
  }
}

function render() {
  if (battle) renderBattle();
  else renderField();
}

function updateStatusWin() {
  statusWin.innerHTML =
    `<div class="sname">${player.name}</div>` +
    `<div class="srow"><span>レベル</span><span>${player.lv}</span></div>` +
    `<div class="srow"><span>HP</span><span>${player.hp}/${player.maxHp}</span></div>` +
    `<div class="srow"><span>MP</span><span>${player.mp}/${player.maxMp}</span></div>` +
    `<div class="srow"><span>G</span><span>${player.gold}</span></div>`;
}

function blinkEnemy() {
  let n = 0;
  const iv = setInterval(() => {
    if (!battle) { clearInterval(iv); return; }
    enemyVisible = !enemyVisible;
    renderBattle();
    if (++n >= 4) {
      enemyVisible = true;
      clearInterval(iv);
      renderBattle();
    }
  }, 70);
}

function shakeScreen() {
  gameEl.classList.remove("shake");
  void gameEl.offsetWidth;
  gameEl.classList.add("shake");
}

// ================= メッセージ =================
let msgQueue = [];
let onMsgDone = null;

function say(text, effect) {
  msgQueue.push({ text, effect });
}

function startMessages(done) {
  onMsgDone = done || null;
  nextMessage();
}

function nextMessage() {
  if (msgQueue.length === 0) {
    hide(msgWin);
    const d = onMsgDone;
    onMsgDone = null;
    if (d) d();
    return;
  }
  const m = msgQueue.shift();
  state = "msg";
  msgText.innerHTML = m.text.replace(/\n/g, "<br>");
  show(msgWin);
  if (m.effect) m.effect();
}

// ================= メニュー =================
let menu = null;

function openMenu(title, options, onSelect, onCancel) {
  menu = { title, options, onSelect, onCancel, index: 0 };
  state = "menu";
  renderMenu();
  show(menuWin);
}

function renderMenu() {
  let html = menu.title ? `<div class="mtitle">${menu.title}</div>` : "";
  menu.options.forEach((o, i) => {
    html += `<div class="mopt ${o.disabled ? "dis" : ""}" data-i="${i}">` +
      `${i === menu.index ? "▶" : "　"}${o.label}</div>`;
  });
  menuWin.innerHTML = html;
}

function closeMenu() {
  menu = null;
  hide(menuWin);
}

function menuInput(cmd) {
  if (!menu) return;
  const n = menu.options.length;
  if (cmd === "up") { menu.index = (menu.index + n - 1) % n; renderMenu(); }
  else if (cmd === "down") { menu.index = (menu.index + 1) % n; renderMenu(); }
  else if (cmd === "ok") {
    const i = menu.index;
    if (menu.options[i].disabled) return;
    const sel = menu.onSelect;
    closeMenu();
    sel(i);
  } else if (cmd === "cancel") {
    const c = menu.onCancel;
    closeMenu();
    if (c) c();
  }
}

// ================= フィールド =================
function tileAt(x, y) { return MAP[y][x]; }

function encounterTable(x, y) {
  if (x >= 14) return ["skel", "mage", "mage", "skel"];
  const d = Math.abs(x - START_X) + Math.abs(y - START_Y);
  if (d <= 6) return ["slime", "slime", "slime", "crow"];
  return ["crow", "ghost", "ghost", "skel"];
}

function tryMove(dx, dy) {
  const nx = player.x + dx, ny = player.y + dy;
  if (nx < 0 || ny < 0 || nx >= MAP_W || ny >= MAP_H) return;
  const t = tileAt(nx, ny);
  if (t === "M" || t === "~") return;
  player.x = nx; player.y = ny;
  renderField();
  if (t === "C") { castleMenu(); return; }
  if (t === "D") { startBattle("maou"); return; }
  if (grace > 0) { grace--; return; }
  const rate = t === "T" ? 0.18 : 0.1;
  if (Math.random() < rate) {
    const table = encounterTable(nx, ny);
    startBattle(table[rnd(0, table.length - 1)]);
  }
}

// ================= お城 =================
function castleMenu() {
  openMenu("おしろ", [
    { label: "やどや（8G）" },
    { label: "やくそうをかう（10G）" },
    { label: "でる" },
  ], (i) => {
    if (i === 0) {
      if (player.gold >= 8) {
        say("「ようこそ やどやへ。\n　ゆっくり おやすみください」");
        say("ぐっすり ねむって\nげんきを とりもどした！", () => {
          player.gold -= 8;
          player.hp = player.maxHp;
          player.mp = player.maxMp;
          updateStatusWin();
        });
      } else {
        say("「ゴールドが たりないようですね…」");
      }
      startMessages(castleMenu);
    } else if (i === 1) {
      if (player.herbs >= 6) say("やくそうは これいじょう もてない！");
      else if (player.gold >= 10) {
        say("やくそうを かった！", () => {
          player.gold -= 10;
          player.herbs++;
          updateStatusWin();
        });
      } else say("「ゴールドが たりないようですね…」");
      startMessages(castleMenu);
    } else {
      state = "field";
    }
  }, () => { state = "field"; });
}

// ================= フィールドメニュー =================
function fieldMenu() {
  const opts = [{ label: "つよさ" }];
  const fieldSpells = learnedSpells().filter((s) => s.field);
  opts.push({ label: `やくそう（${player.herbs}こ）`, disabled: player.herbs <= 0 });
  fieldSpells.forEach((s) => {
    opts.push({ label: `${s.name}　MP${s.mp}`, spell: s, disabled: player.mp < s.mp });
  });
  opts.push({ label: "とじる" });

  openMenu("メニュー", opts, (i) => {
    const o = opts[i];
    if (o.label === "つよさ") {
      const next = player.lv < MAX_LV ? LV_TABLE[player.lv].exp - player.exp : 0;
      say(`レベル：${player.lv}　けいけんち：${player.exp}\n` +
        `こうげき力：${player.atk}　しゅび力：${player.def}\n` +
        (player.lv < MAX_LV ? `つぎのレベルまで あと ${next}` : "レベルは さいだいだ！"));
      startMessages(fieldMenu);
    } else if (o.label.startsWith("やくそう")) {
      useHerbField();
    } else if (o.spell) {
      useHealSpellField(o.spell);
    } else {
      state = "field";
    }
  }, () => { state = "field"; });
}

function useHerbField() {
  if (player.hp >= player.maxHp) {
    say("HPは まんたんだ！");
  } else {
    const h = rnd(20, 30);
    say("やくそうを つかった！");
    say(`HPが ${h} かいふくした！`, () => {
      player.herbs--;
      player.hp = Math.min(player.maxHp, player.hp + h);
      updateStatusWin();
    });
  }
  startMessages(() => { state = "field"; });
}

function useHealSpellField(s) {
  if (player.hp >= player.maxHp) {
    say("HPは まんたんだ！");
  } else {
    const h = rnd(s.min, s.max);
    say(`${player.name}は ${s.name}を となえた！`);
    say(`HPが ${h} かいふくした！`, () => {
      player.mp -= s.mp;
      player.hp = Math.min(player.maxHp, player.hp + h);
      updateStatusWin();
    });
  }
  startMessages(() => { state = "field"; });
}

// ================= 戦闘 =================
function calcDmg(atk, def) {
  const base = Math.max(1, atk - Math.floor(def / 2));
  return Math.max(1, Math.floor(base * (0.5 + Math.random() * 0.5)));
}

function startBattle(key) {
  const E = ENEMIES[key];
  battle = { e: { ...E, hp: E.hp } };
  enemyVisible = true;
  renderBattle();
  enemyWin.innerHTML = E.name;
  show(enemyWin);
  say(`${E.name}が あらわれた！`);
  startMessages(playerCommand);
}

function playerCommand() {
  openMenu(player.name, [
    { label: "こうげき" },
    { label: "じゅもん" },
    { label: "どうぐ" },
    { label: "にげる" },
  ], (i) => {
    if (i === 0) doAttack();
    else if (i === 1) spellMenu();
    else if (i === 2) doHerb();
    else doFlee();
  }, null);
}

function doAttack() {
  const e = battle.e;
  say(`${player.name}の こうげき！`);
  const crit = Math.random() < 1 / 16;
  let dmg;
  if (crit) {
    say("かいしんの いちげき！！");
    dmg = Math.max(1, Math.floor(player.atk * (0.9 + Math.random() * 0.4)));
  } else {
    dmg = calcDmg(player.atk, e.def);
  }
  say(`${e.name}に ${dmg}の ダメージ！`, () => {
    e.hp -= dmg;
    blinkEnemy();
  });
  startMessages(afterPlayerAction);
}

function spellMenu() {
  const spells = learnedSpells();
  if (spells.length === 0) {
    say("じゅもんを まだ おぼえていない！");
    startMessages(playerCommand);
    return;
  }
  openMenu("じゅもん", spells.map((s) => ({
    label: `${s.name}　MP${s.mp}`,
    disabled: player.mp < s.mp,
  })), (i) => castSpellBattle(spells[i]), playerCommand);
}

function castSpellBattle(s) {
  const e = battle.e;
  player.mp -= s.mp;
  say(`${player.name}は ${s.name}を となえた！`, updateStatusWin);
  if (s.type === "heal") {
    const h = rnd(s.min, s.max);
    say(`HPが ${h} かいふくした！`, () => {
      player.hp = Math.min(player.maxHp, player.hp + h);
      updateStatusWin();
    });
  } else {
    const dmg = rnd(s.min, s.max);
    say(`${e.name}に ${dmg}の ダメージ！`, () => {
      e.hp -= dmg;
      blinkEnemy();
    });
  }
  startMessages(afterPlayerAction);
}

function doHerb() {
  if (player.herbs <= 0) {
    say("やくそうを もっていない！");
    startMessages(playerCommand);
    return;
  }
  const h = rnd(20, 30);
  say(`${player.name}は やくそうを つかった！`);
  say(`HPが ${h} かいふくした！`, () => {
    player.herbs--;
    player.hp = Math.min(player.maxHp, player.hp + h);
    updateStatusWin();
  });
  startMessages(afterPlayerAction);
}

function doFlee() {
  const e = battle.e;
  say(`${player.name}は にげだした！`);
  if (!e.boss && Math.random() < 0.6) {
    startMessages(() => endBattle());
  } else {
    say("しかし まわりこまれてしまった！");
    startMessages(enemyTurn);
  }
}

function afterPlayerAction() {
  if (battle.e.hp <= 0) victory();
  else enemyTurn();
}

function enemyTurn() {
  const e = battle.e;
  let dmg;
  if (e.magic && Math.random() < e.magic.rate) {
    say(`${e.name}は ${e.magic.name}を となえた！`);
    dmg = rnd(e.magic.min, e.magic.max);
  } else {
    say(`${e.name}の こうげき！`);
    dmg = calcDmg(e.atk, player.def);
  }
  say(`${player.name}は ${dmg}の ダメージを うけた！`, () => {
    player.hp = Math.max(0, player.hp - dmg);
    updateStatusWin();
    shakeScreen();
  });
  startMessages(afterEnemyAction);
}

function afterEnemyAction() {
  if (player.hp <= 0) defeated();
  else playerCommand();
}

function victory() {
  const e = battle.e;
  say(`${e.name}を たおした！`);
  if (e.boss) {
    say("まおうじょうに ひかりが さしこみ\nやみは きえさった！");
    startMessages(showEnding);
    return;
  }
  say(`けいけんち ${e.exp}ポイント かくとく！\n${e.gold}ゴールドを てにいれた！`, () => {
    updateStatusWin();
  });
  player.exp += e.exp;
  player.gold += e.gold;
  // レベルアップ判定
  while (player.lv < MAX_LV && player.exp >= LV_TABLE[player.lv].exp) {
    const oldLv = player.lv;
    const before = { hp: player.maxHp, mp: player.maxMp, atk: player.atk, def: player.def };
    applyLevel(oldLv + 1);
    player.hp += player.maxHp - before.hp;
    player.mp += player.maxMp - before.mp;
    say(`${player.name}は レベル${player.lv}に あがった！`, updateStatusWin);
    say(`こうげき力が ${player.atk - before.atk}　しゅび力が ${player.def - before.def}\n` +
      `さいだいHPが ${player.maxHp - before.hp}　さいだいMPが ${player.maxMp - before.mp} あがった！`);
    SPELLS.filter((s) => s.lv === player.lv).forEach((s) => {
      say(`じゅもん ${s.name}を おぼえた！`);
    });
  }
  if (player.herbs < 6 && Math.random() < 0.25) {
    say(`${e.name}は やくそうを おとしていった！`, () => { player.herbs++; });
  }
  startMessages(() => endBattle());
}

function defeated() {
  say(`${player.name}は しんでしまった！`);
  say("……");
  say("おうさまの いのりによって\nよみがえった！", () => {
    player.gold = Math.floor(player.gold / 2);
    player.hp = player.maxHp;
    player.mp = player.maxMp;
    player.x = START_X;
    player.y = START_Y;
    updateStatusWin();
  });
  startMessages(() => endBattle());
}

function endBattle() {
  battle = null;
  grace = 2;
  hide(enemyWin);
  state = "field";
  renderField();
  updateStatusWin();
}

// ================= エンディング =================
function showEnding() {
  battle = null;
  state = "ending";
  hide(enemyWin);
  hide(msgWin);
  hide(statusWin);
  document.getElementById("endText").innerHTML =
    `ゆうしゃ ${player.name}は まおうを たおし<br>せかいに へいわを とりもどした！<br><br>` +
    `とうたつレベル：${player.lv}`;
  show(document.getElementById("endOv"));
}

// ================= 入力 =================
function input(cmd) {
  if (state === "msg") {
    if (cmd === "ok" || cmd === "cancel") nextMessage();
    return;
  }
  if (state === "menu") { menuInput(cmd); return; }
  if (state === "field") {
    if (cmd === "up") tryMove(0, -1);
    else if (cmd === "down") tryMove(0, 1);
    else if (cmd === "left") tryMove(-1, 0);
    else if (cmd === "right") tryMove(1, 0);
    else if (cmd === "cancel") fieldMenu();
  }
}

const KEYMAP = {
  ArrowUp: "up", w: "up", W: "up",
  ArrowDown: "down", s: "down", S: "down",
  ArrowLeft: "left", a: "left", A: "left",
  ArrowRight: "right", d: "right", D: "right",
  Enter: "ok", " ": "ok", z: "ok", Z: "ok",
  x: "cancel", X: "cancel", Escape: "cancel",
};

document.addEventListener("keydown", (e) => {
  if (state === "title") {
    if (e.key === "Enter" && document.activeElement !== document.getElementById("nameInput")) startGame();
    return;
  }
  const cmd = KEYMAP[e.key];
  if (!cmd) return;
  e.preventDefault();
  if ((cmd === "ok" || cmd === "cancel") && e.repeat) return;
  input(cmd);
});

// タッチパッド（押しっぱなしで連続移動）
let holdTimer = null;
document.querySelectorAll("#pad .pbtn").forEach((btn) => {
  const cmd = btn.dataset.cmd;
  btn.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    input(cmd);
    if (["up", "down", "left", "right"].includes(cmd)) {
      clearInterval(holdTimer);
      holdTimer = setInterval(() => input(cmd), 160);
    }
  });
  ["pointerup", "pointercancel", "pointerleave"].forEach((ev) =>
    btn.addEventListener(ev, () => clearInterval(holdTimer)));
});

// メニューをタップで選択
menuWin.addEventListener("click", (e) => {
  const t = e.target.closest(".mopt");
  if (!t || !menu) return;
  menu.index = +t.dataset.i;
  renderMenu();
  menuInput("ok");
});

// メッセージはタップで送り
msgWin.addEventListener("click", () => { if (state === "msg") nextMessage(); });
cv.addEventListener("click", () => { if (state === "msg") nextMessage(); });

// ================= 開始処理 =================
function startGame() {
  const name = document.getElementById("nameInput").value.trim();
  player.name = name || "ゆうしゃ";
  applyLevel(1);
  player.hp = player.maxHp;
  player.mp = player.maxMp;
  hide(document.getElementById("titleOv"));
  show(statusWin);
  updateStatusWin();
  state = "field";
  renderField();
  say("おうさま「ゆうしゃ " + player.name + "よ！\n　ひがしの まおうじょうに すむ\n　まおうを たおしてくれ！」");
  say("おしろでは やどや（かいふく）と\nやくそうの かいものが できるぞ。");
  startMessages(() => { state = "field"; });
}

document.getElementById("startBtn").addEventListener("click", startGame);
document.getElementById("restartBtn").addEventListener("click", () => location.reload());

// 画面サイズに合わせて縮小
function fitScale() {
  const s = Math.min(1, (window.innerWidth - 16) / 640);
  document.getElementById("scaler").style.transform = `scale(${s})`;
  document.getElementById("scaler").style.height = `${448 * s}px`;
}
window.addEventListener("resize", fitScale);
fitScale();

renderField();
