import { convertCssHslToOklch, convertAllCssColorsToOklch } from "./index.js";

// Example 1: Single conversion
console.log("=== Single HSL to OKLCH Conversion ===");
console.log("Input: '220 6.1224% 9.6078%'");
const singleResult = convertCssHslToOklch("220 6.1224% 9.6078%");
console.log(`Output: [${singleResult.join(", ")}]`);
console.log(
  `CSS: oklch(${singleResult[0]} ${singleResult[1]} ${singleResult[2]})\n`
);

// Example 2: CSS shorthand format (no percentages)
console.log("=== CSS Shorthand Format ===");
console.log("Input: '200 9 6'");
const shorthandResult = convertCssHslToOklch("200 9 6");
console.log(`Output: [${shorthandResult.join(", ")}]`);
console.log(
  `CSS: oklch(${shorthandResult[0]} ${shorthandResult[1]} ${shorthandResult[2]})\n`
);

// Example 3: Convert all CSS variables

// CSS Variables from your stylesheet
const cssVariables = {
  ring: "0 0% 60%",
  "background-back": "240 3.0303% 6.4706%",
  background: "200 9 6",
  "background-front": "220 6.1224% 9.6078%",
  primary: "209 95% 59%",
  border: "223 8 20",
  foreground: "334 34% 98%",
  muted: "223 9% 15%",
  "muted-foreground": "240 0.95238% 58.824%",
  popover: "220 6.1224% 9.6078%",
  "popover-foreground": "334 34% 98%",
  card: "220 6.1224% 14.6078%",
  "card-foreground": "334 34% 98%",
  input: "226.67 11.688% 15.098%",
  "primary-foreground": "0 0% 100%",
  secondary: "174 61.2% 33.3%",
  "secondary-foreground": "334 0% 100%",
  accent: "228 7.6923% 20.745%",
  "accent-foreground": "220 5.6604% 89.608%",
  destructive: "358.16 68.78% 53.53%",
  "destructive-foreground": "0 0% 100%",
  "ring-final": "217.5 9.09% 17.25%",
  "sidebar-background": "240 5.9% 10%",
  "sidebar-foreground": "240 4.8% 95.9%",
  "sidebar-primary": "224.3 76.3% 48%",
  "sidebar-primary-foreground": "0 0% 100%",
  "sidebar-accent": "240 3.7% 15.9%",
  "sidebar-accent-foreground": "240 4.8% 95.9%",
  "sidebar-border": "240 3.7% 15.9%",
  "sidebar-ring": "217.2 91.2% 59.8%",
};
console.log("=== All CSS Variables Converted to OKLCH ===");
const allOklchColors = convertAllCssColorsToOklch(cssVariables);

console.log("CSS Custom Properties (OKLCH format):");
console.log(":root {");
for (const [name, oklch] of Object.entries(allOklchColors)) {
  console.log(`  --${name}: oklch(${oklch[0]} ${oklch[1]} ${oklch[2]});`);
}
console.log("}\n");

// Example 4: Compare specific colors
console.log("=== Color Comparison ===");
const compareColors = [
  { name: "background", hsl: "200 9 6" },
  { name: "primary", hsl: "209 95% 59%" },
  { name: "destructive", hsl: "358.16 68.78% 53.53%" },
];

for (const color of compareColors) {
  const oklch = convertCssHslToOklch(color.hsl);
  console.log(`${color.name}:`);
  console.log(`  HSL: ${color.hsl}`);
  console.log(`  OKLCH: ${oklch[0]} ${oklch[1]} ${oklch[2]}`);
  console.log("");
}

// Example 5: Demonstrate error handling
console.log("=== Error Handling Examples ===");
try {
  convertCssHslToOklch("invalid input");
} catch (error) {
  console.log("✓ Caught invalid format error:", (error as Error).message);
}

try {
  convertCssHslToOklch("300 200% 50%"); // Invalid saturation > 100%
} catch (error) {
  console.log("✓ Caught range validation error:", (error as Error).message);
}
