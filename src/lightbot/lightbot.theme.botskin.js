// Skins do LightBot: variações de cor (filtro de canvas) e spritesheets alternativos do robô.
// A skin escolhida é guardada no localStorage para persistir entre sessões.

const STORAGE_KEY = "lightbot.botSkin";

export const DEFAULT_BOT_SKIN = "classic";
export const DEFAULT_BOT_SPRITE = "img/sprites.png";

export const BOT_SKINS = Object.freeze({
  classic: { label: "Classic", filter: "none" },
  ocean: { label: "Ocean", filter: "hue-rotate(150deg)" },
  forest: { label: "Forest", filter: "hue-rotate(90deg)" },
  violet: { label: "Violet", filter: "hue-rotate(240deg)" },
  rose: { label: "Rose", filter: "hue-rotate(300deg)" },
  golden: { label: "Golden", filter: "sepia(1) saturate(2)" },
  shadow: { label: "Shadow", filter: "grayscale(1) brightness(0.8)" },
  sunset: { label: "Sunset", filter: "hue-rotate(330deg) saturate(1.3)" },
  candy: { label: "Candy", filter: "hue-rotate(320deg) saturate(1.6) brightness(1.1)" },
  og: { label: "OG skin", filter: "none", sprite: "img/skins/skin-custom.png" },
  original: { label: "Original", filter: "none", sprite: "img/skins/skin-classic.png" },
});

let currentSkin = DEFAULT_BOT_SKIN;
let loaded = false;

function readStoredSkin() {
  try {
    return globalThis.localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

export function isValidBotSkin(id) {
  return typeof id === "string" && Object.prototype.hasOwnProperty.call(BOT_SKINS, id);
}

export function getBotSkin() {
  if (!loaded) {
    loaded = true;
    const stored = readStoredSkin();
    if (isValidBotSkin(stored)) {
      currentSkin = stored;
    }
  }
  return currentSkin;
}

export function setBotSkin(id) {
  const next = isValidBotSkin(id) ? id : DEFAULT_BOT_SKIN;
  currentSkin = next;
  loaded = true;
  try {
    globalThis.localStorage.setItem(STORAGE_KEY, next);
  } catch {
    // Armazenamento indisponível: a skin vale apenas para a sessão atual.
  }
  return next;
}

export function getBotSkinFilter() {
  return BOT_SKINS[getBotSkin()].filter;
}

export function getBotSkinSprite() {
  return BOT_SKINS[getBotSkin()].sprite || DEFAULT_BOT_SPRITE;
}

function updateBotSkinPreview(preview) {
  if (!preview || !preview.style) return;
  preview.style.backgroundImage = `url("${getBotSkinSprite()}")`;
  preview.style.filter = getBotSkinFilter();
}

// Liga o <select id="skinSelect"> da tela inicial à skin salva, atualiza a prévia e grava a escolha ao mudar.
export function initBotSkinSelect(doc = globalThis.document) {
  const select = doc ? doc.getElementById("skinSelect") : null;
  if (!select) return null;
  const preview = doc ? doc.getElementById("skinPreview") : null;
  select.value = getBotSkin();
  updateBotSkinPreview(preview);
  select.addEventListener("change", () => {
    select.value = setBotSkin(select.value);
    updateBotSkinPreview(preview);
  });
  return select;
}
