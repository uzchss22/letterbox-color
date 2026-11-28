async function apply() {
  const settings = await chrome.storage.local.get(DEFAULTS);
  const root = document.documentElement;

  root.toggleAttribute("data-letterbox", settings.enabled);
  root.style.setProperty("--letterbox-background", backgroundOf(settings));
}

apply();
chrome.storage.onChanged.addListener(apply);
