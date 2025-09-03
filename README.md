# HSL to OKLCH Color Converter

A simple TypeScript utility for converting HSL color values to OKLCH color space using the `colorjs.io` library. Perfect for modernizing CSS custom properties and working with the latest color spaces.

## What is OKLCH?

OKLCH (OK Lightness Chroma Hue) is a perceptually uniform color space that provides:

- Better color interpolation
- More predictable lightness scaling
- Wider color gamut support
- Better accessibility for contrast calculations

## Features

- ✅ Convert individual HSL strings to OKLCH
- ✅ Batch convert CSS custom properties
- ✅ Handle both percentage and unitless HSL formats
- ✅ Proper decimal formatting for CSS usage
- ✅ TypeScript support with full type safety
- ✅ Built on the robust `colorjs.io` library

## Installation

```bash
bun install
```

## Usage

### Convert a Single HSL Value

```typescript
import { convertCssHslToOklch } from "./index.js";

// With percentages
const oklch1 = convertCssHslToOklch("240 3.0303% 6.4706%");
// Returns: [6.47, 0.0089, 265.25, 1]

// Without percentages (CSS shorthand)
const oklch2 = convertCssHslToOklch("200 9 6");
// Returns: [6.42, 0.0123, 258.91, 1]
```

### Convert All CSS Variables

```typescript
import { convertAllCssColorsToOklch } from "./index.js";

const allColors = convertAllCssColorsToOklch();
console.log(allColors["background-front"]);
// Returns: [9.61, 0.0123, 265.43, 1]
```

### Output Format

The functions return an array with four values:

- **[0] Lightness**: 0-100 (percentage, ready for CSS)
- **[1] Chroma**: 0-0.4+ (color intensity)
- **[2] Hue**: 0-360 (degrees)
- **[3] Alpha**: 0-1 (transparency)

### Use in CSS

```css
:root {
  /* Original HSL */
  --background: 220 6.1224% 9.6078%;

  /* Converted to OKLCH */
  --background: oklch(9.61 0.0123 265.43);
}
```

## Running the Examples

```bash
bun examples.ts
```

This will run comprehensive examples showing:

- Single color conversions
- Batch processing of CSS variables
- Different input formats
- Error handling demonstrations
- CSS-ready output formatting

## Supported Input Formats

- `"240 3.0303% 6.4706%"` (with percentages)
- `"200 9 6"` (CSS shorthand without percentages)
- `"0 0% 60%"` (mixed format)

## Error Handling

The functions include validation for:

- Proper HSL format (3 space-separated values)
- Numeric value validation
- Range checking for saturation and lightness

## Built With

- [colorjs.io](https://colorjs.io/) - Comprehensive color manipulation library
- [Bun](https://bun.sh/) - Fast JavaScript runtime and toolkit
- TypeScript - Type-safe JavaScript

## License

MIT
