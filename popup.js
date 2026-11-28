const $ = (id) => document.getElementById(id);
const COLOR_IDS = ["color", "gradientStart", "gradientEnd"];

for (const { id, name, background, preview } of PRESETS) {
  const swatch = document.createElement("input");
  Object.assign(swatch, { type: "radio", name: "selected", value: id, title: name, className: "swatch" });
  swatch.setAttribute("aria-label", name);
  swatch.style.background = preview ?? background;
  $("presets").append(swatch);
}

const swatches = [...document.querySelectorAll('input[name="selected"]')];

function readForm() {
  const settings = {
    enabled: $("enabled").checked,
    selected: swatches.find((swatch) => swatch.checked)?.value ?? DEFAULTS.selected,
  };
  for (const id of COLOR_IDS) settings[id] = $(id).value;
  return settings;
}

function render() {
  const settings = readForm();

  $("options").disabled = !settings.enabled;
  $("color-field").hidden = settings.selected !== "custom-solid";
  $("start-field").hidden = $("end-field").hidden = settings.selected !== "custom-gradient";

  for (const swatch of document.querySelectorAll(".swatch.add")) {
    swatch.style.background = backgroundOf({ ...settings, selected: swatch.value });
  }
}

chrome.storage.local.get(DEFAULTS).then((settings) => {
  $("enabled").checked = settings.enabled;
  const current = swatches.find((swatch) => swatch.value === settings.selected) ?? swatches[0];
  current.checked = true;
  for (const id of COLOR_IDS) $(id).value = settings[id];
  render();
});

document.addEventListener("input", () => {
  chrome.storage.local.set(readForm());
  render();
});
