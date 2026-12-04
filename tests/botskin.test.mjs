import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createBox } from '../src/lightbot/lightbot.model.box.js';
import { createLightBox } from '../src/lightbot/lightbot.model.lightbox.js';
import { createDirections } from '../src/lightbot/lightbot.model.directions.js';
import { createBotInstructions } from '../src/lightbot/lightbot.model.bot.instructions.js';
import { createBot } from '../src/lightbot/lightbot.model.bot.js';
import { createMap } from '../src/lightbot/lightbot.model.map.js';
import { extendBoxView } from '../src/lightbot/lightbot.view.canvas.box.js';
import { extendBotView } from '../src/lightbot/lightbot.view.canvas.bot.js';
import { createBotAnimations } from '../src/lightbot/lightbot.view.canvas.bot.animations.js';
import {
  BOT_SKINS,
  DEFAULT_BOT_SKIN,
  DEFAULT_BOT_SPRITE,
  getBotSkin,
  getBotSkinFilter,
  getBotSkinSprite,
  initBotSkinSelect,
  isValidBotSkin,
  setBotSkin,
} from '../src/lightbot/lightbot.theme.botskin.js';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');

function withStorage(t, initial = {}) {
  const previous = Object.getOwnPropertyDescriptor(globalThis, 'localStorage');
  const store = new Map(Object.entries(initial));
  Object.defineProperty(globalThis, 'localStorage', {
    configurable: true,
    value: { getItem: key => (store.has(key) ? store.get(key) : null), setItem: (key, value) => store.set(key, String(value)) },
  });
  t.after(() => {
    if (previous) Object.defineProperty(globalThis, 'localStorage', previous);
    else delete globalThis.localStorage;
    setBotSkin(DEFAULT_BOT_SKIN);
  });
  return store;
}

test('every skin has a label and a valid canvas filter, and the default is a known skin', () => {
  assert.ok(isValidBotSkin(DEFAULT_BOT_SKIN));
  assert.equal(BOT_SKINS[DEFAULT_BOT_SKIN].filter, 'none');
  for (const [id, skin] of Object.entries(BOT_SKINS)) {
    assert.ok(skin.label.trim(), `${id}: missing label`);
    assert.match(skin.filter, /^(none|(hue-rotate|sepia|saturate|grayscale|brightness)\([^)]*\)( (hue-rotate|sepia|saturate|grayscale|brightness)\([^)]*\))*)$/, `${id}: invalid filter`);
  }
});

test('setBotSkin persists valid skins and falls back to the default for unknown ids', t => {
  const store = withStorage(t);
  assert.equal(setBotSkin('ocean'), 'ocean');
  assert.equal(getBotSkin(), 'ocean');
  assert.equal(getBotSkinFilter(), BOT_SKINS.ocean.filter);
  assert.equal(store.get('lightbot.botSkin'), 'ocean');
  for (const invalid of ['nope', '', null, undefined, 42, '__proto__', 'toString']) {
    assert.equal(setBotSkin(invalid), DEFAULT_BOT_SKIN, String(invalid));
    assert.equal(getBotSkinFilter(), 'none');
  }
});

test('setBotSkin keeps working when localStorage is unavailable', t => {
  const previous = Object.getOwnPropertyDescriptor(globalThis, 'localStorage');
  Object.defineProperty(globalThis, 'localStorage', { configurable: true, get() { throw new Error('blocked'); } });
  t.after(() => {
    if (previous) Object.defineProperty(globalThis, 'localStorage', previous);
    else delete globalThis.localStorage;
    setBotSkin(DEFAULT_BOT_SKIN);
  });
  assert.equal(setBotSkin('rose'), 'rose');
  assert.equal(getBotSkin(), 'rose');
});

test('the welcome screen offers exactly the skins defined in the module', () => {
  const select = html.match(/<select id="skinSelect"[\s\S]*?<\/select>/);
  assert.ok(select, 'Missing #skinSelect in index.html');
  const options = [...select[0].matchAll(/<option value="([^"]+)">([^<]+)<\/option>/g)].map(match => [match[1], match[2]]);
  assert.deepEqual(options, Object.entries(BOT_SKINS).map(([id, skin]) => [id, skin.label]));
});

test('initBotSkinSelect shows the current skin, updates the preview, and saves changes', t => {
  const store = withStorage(t);
  setBotSkin('forest');
  const select = { value: '', handlers: {}, addEventListener(name, callback) { this.handlers[name] = callback; } };
  const preview = { style: { backgroundImage: '', filter: '' } };
  const doc = { getElementById: id => (id === 'skinSelect' ? select : id === 'skinPreview' ? preview : null) };
  assert.equal(initBotSkinSelect(doc), select);
  assert.equal(select.value, 'forest');
  assert.equal(preview.style.backgroundImage, `url("${DEFAULT_BOT_SPRITE}")`);
  assert.equal(preview.style.filter, BOT_SKINS.forest.filter);
  select.value = 'og';
  select.handlers.change();
  assert.equal(getBotSkin(), 'og');
  assert.equal(store.get('lightbot.botSkin'), 'og');
  assert.equal(preview.style.backgroundImage, `url("${BOT_SKINS.og.sprite}")`);
  assert.equal(preview.style.filter, 'none');
  select.value = 'unknown';
  select.handlers.change();
  assert.equal(select.value, DEFAULT_BOT_SKIN);
  assert.equal(preview.style.backgroundImage, `url("${DEFAULT_BOT_SPRITE}")`);
  assert.equal(preview.style.filter, 'none');
  assert.equal(initBotSkinSelect({ getElementById: () => null }), null);
});

test('the bot is drawn with the selected skin filter and the previous filter is restored', t => {
  withStorage(t);
  const previousImage = globalThis.Image;
  globalThis.Image = class {};
  t.after(() => { if (previousImage) globalThis.Image = previousImage; else delete globalThis.Image; });
  const Box = createBox();
  const LightBox = createLightBox({ Box });
  const instructions = createBotInstructions();
  let map;
  const bot = createBot({ directions: createDirections(), getMap: () => map, instructions, LightBox });
  map = createMap({ bot, Box, LightBox });
  map.loadMap(0);
  const filters = [];
  const ctx = { filter: 'none', drawImage() { filters.push(this.filter); } };
  const app = { speedMultiplier: 1, projection: { project: (x, y, z) => ({ x: x - z, y: -y - z }) }, ctx };
  extendBoxView({ bot, map, instructions, Box, LightBox, app });
  extendBotView({ app, bot, map, animations: createBotAnimations(), instructions });
  bot.draw();
  setBotSkin('violet');
  bot.draw();
  setBotSkin('classic');
  bot.draw();
  assert.deepEqual(filters, ['none', BOT_SKINS.violet.filter, 'none']);
  assert.equal(ctx.filter, 'none');
});

test('custom spritesheet skins update the drawn image source and restore default sprite', t => {
  withStorage(t);
  const previousImage = globalThis.Image;
  globalThis.Image = class {};
  t.after(() => { if (previousImage) globalThis.Image = previousImage; else delete globalThis.Image; });
  const Box = createBox();
  const LightBox = createLightBox({ Box });
  const instructions = createBotInstructions();
  let map;
  const bot = createBot({ directions: createDirections(), getMap: () => map, instructions, LightBox });
  map = createMap({ bot, Box, LightBox });
  map.loadMap(0);
  const sources = [];
  const ctx = { filter: 'none', drawImage(img) { sources.push(img.src); } };
  const app = { speedMultiplier: 1, projection: { project: (x, y, z) => ({ x: x - z, y: -y - z }) }, ctx };
  extendBoxView({ bot, map, instructions, Box, LightBox, app });
  extendBotView({ app, bot, map, animations: createBotAnimations(), instructions });
  bot.draw();
  setBotSkin('og');
  bot.draw();
  setBotSkin('original');
  bot.draw();
  setBotSkin('classic');
  bot.draw();
  assert.deepEqual(sources, [
    DEFAULT_BOT_SPRITE,
    BOT_SKINS.og.sprite,
    BOT_SKINS.original.sprite,
    DEFAULT_BOT_SPRITE,
  ]);
  assert.equal(getBotSkinSprite(), DEFAULT_BOT_SPRITE);
});
