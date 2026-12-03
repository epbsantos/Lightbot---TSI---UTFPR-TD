// Skins do LightBot: variações de cor do robô aplicadas por filtro de canvas.
// A skin escolhida é guardada no localStorage para persistir entre sessões.

const STORAGE_KEY = "lightbot.botSkin";

export const DEFAULT_BOT_SKIN = "classic";

export const BOT_SKINS = Object.freeze({
  classic: { label: "Classic", filter: "none" },
  ocean: { label: "Ocean", filter: "hue-rotate(150deg)" },
  forest: { label: "Forest", filter: "hue-rotate(90deg)" },
  violet: { label: "Violet", filter: "hue-rotate(240deg)" },
  rose: { label: "Rose", filter: "hue-rotate(300deg)" },
  golden: { label: "Golden", filter: "sepia(1) saturate(2)" },
  shadow: { label: "Shadow", filter: "grayscale(1) brightness(0.8)" },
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

// Liga o <select id="skinSelect"> da tela inicial à skin salva e grava a escolha ao mudar.
export function initBotSkinSelect(doc = globalThis.document) {
  const select = doc ? doc.getElementById("skinSelect") : null;
  if (!select) return null;
  select.value = getBotSkin();
  select.addEventListener("change", () => {
    select.value = setBotSkin(select.value);
  });
  return select;
}
