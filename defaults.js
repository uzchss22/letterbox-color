const BAR_COLORS = ["#c0c0c0", "#c0c000", "#00c0c0", "#00c000", "#c000c0", "#c00000", "#0000c0"];

const stripes = (width, unit) =>
  BAR_COLORS.map((color, i) => `${color} 0 ${(i + 1) * width}${unit}`).join(", ");

const gradient = (start, end) => `linear-gradient(135deg, ${start}, ${end})`;

const PRESETS = [
  { id: "white", name: "White", background: "#ffffff" },
  { id: "light-gray", name: "Light gray", background: "#d9d9d9" },
  { id: "dark-gray", name: "Dark gray", background: "#3c3c3c" },
  { id: "beige", name: "Beige", background: "#f1e7d3" },
  { id: "blue", name: "Blue", background: "#a8c8ff" },
  { id: "pink", name: "Pink", background: "#ffc2d4" },
  { id: "white-black", name: "White to black", background: gradient("#ffffff", "#000000") },
  { id: "sky", name: "Sky", background: gradient("#4f9dff", "#e3f4ff") },
  { id: "sunset", name: "Sunset", background: gradient("#ff9a5a", "#7b4fa3") },
  {
    id: "color-bars",
    name: "Color bars",
    background: `repeating-linear-gradient(90deg, ${stripes(48, "px")})`,
    preview: `linear-gradient(90deg, ${stripes(100 / BAR_COLORS.length, "%")})`,
  },
];

const DEFAULTS = {
  enabled: true,
  selected: "white", // a preset id, "custom-solid" or "custom-gradient"
  color: "#7fbf9f",
  gradientStart: "#ff8fb1",
  gradientEnd: "#7fd8ff",
};

function backgroundOf({ selected, color, gradientStart, gradientEnd }) {
  if (selected === "custom-solid") return color;
  if (selected === "custom-gradient") return gradient(gradientStart, gradientEnd);
  return (PRESETS.find((preset) => preset.id === selected) ?? PRESETS[0]).background;
}
