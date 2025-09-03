import Color from "colorjs.io";

/**
 * Converts an HSL string to OKLCH color space
 * @param hslString - HSL string in format "240 3.0303% 6.4706%" (hue saturation lightness)
 * @returns OKLCH values as an object with l, c, h properties
 */
function convertHslToOklch(hslString: string) {
  // Parse the HSL string
  const parts = hslString.trim().split(/\s+/);

  if (parts.length !== 3) {
    throw new Error(
      "Invalid HSL format. Expected format: '240 3.0303% 6.4706%'"
    );
  }

  // Extract hue, saturation, and lightness
  const hue = parseFloat(parts[0]!);
  const saturation = parseFloat(parts[1]!.replace("%", ""));
  const lightness = parseFloat(parts[2]!.replace("%", ""));

  // Validate ranges
  if (isNaN(hue) || isNaN(saturation) || isNaN(lightness)) {
    throw new Error("Invalid HSL values. All values must be numbers.");
  }

  if (saturation < 0 || saturation > 100 || lightness < 0 || lightness > 100) {
    throw new Error("Saturation and lightness must be between 0% and 100%");
  }

  // Create Color object from HSL
  const color = new Color("hsl", [hue, saturation, lightness]);

  // Convert to OKLCH
  const oklchColor = color.to("oklch");

  // Return the OKLCH coordinates with adjusted lightness decimal
  const [l, c, h] = oklchColor.coords;
  return [
    Math.round(l * 10000) / 100, // Move decimal 2 places right (0.096 -> 9.6)
    c,
    h,
    oklchColor.alpha,
  ];
}

/**
 * Converts CSS HSL values (which may be missing % signs) to OKLCH
 * @param cssHslString - HSL string in CSS format like "240 3.0303% 6.4706%" or "200 9 6"
 */
function convertCssHslToOklch(cssHslString: string) {
  const parts = cssHslString.trim().split(/\s+/);

  if (parts.length !== 3) {
    throw new Error(
      "Invalid HSL format. Expected format: '240 3.0303% 6.4706%' or '200 9 6'"
    );
  }

  // Extract hue, saturation, and lightness - handle missing % signs
  const hue = parseFloat(parts[0]!);
  const saturation = parseFloat(parts[1]!.replace("%", ""));
  const lightness = parseFloat(parts[2]!.replace("%", ""));

  // Validate ranges
  if (isNaN(hue) || isNaN(saturation) || isNaN(lightness)) {
    throw new Error("Invalid HSL values. All values must be numbers.");
  }

  // Create Color object from HSL
  const color = new Color("hsl", [hue, saturation, lightness]);

  // Convert to OKLCH
  const oklchColor = color.to("oklch");

  // Return the OKLCH coordinates with adjusted lightness decimal
  const [l, c, h] = oklchColor.coords;
  return [
    Math.round(l * 10000) / 100, // Move decimal 2 places right
    Math.round(c * 10000) / 10000, // Keep chroma precise
    Math.round(h * 100) / 100, // Round hue to 2 decimal places
    oklchColor.alpha,
  ];
}

function convertAllCssColorsToOklch(cssVariables: Record<string, string>) {
  const oklchColors: Record<string, number[]> = {};

  for (const [name, hslValue] of Object.entries(cssVariables)) {
    try {
      oklchColors[name] = convertCssHslToOklch(hslValue);
    } catch (error) {
      console.error(`Error converting ${name}: ${hslValue}`, error);
    }
  }

  return oklchColors;
}

export { convertHslToOklch, convertCssHslToOklch, convertAllCssColorsToOklch };
