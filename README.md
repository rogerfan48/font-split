# Font Split Build Script

Split large Chinese fonts into network-friendly WOFF2 chunks with CSS, using `cn-font-split` v7.

## What This Does

- Takes `.otf` (or `.ttf`) files from `src/`
- Splits each font into ~70KB WOFF2 shards
- Generates a `result.css` per weight with `@font-face` rules
- Outputs to `dist/<font-name>/`

## Prerequisites

- Node.js 18+ (tested with Node 22)
- macOS / Linux / Windows

## Install

```zsh
npm install
```

## Usage

1. Put your font files in `src/` (e.g. `jf-jinxuan-*.otf`).
2. Adjust the font list or family name in `build.js` if needed.
3. Run the build:

   ```zsh
   npm run build
   ```

4. Check output under `dist/<weight-folder>/` for many `.woff2` files and a `result.css`.

## Folder Structure

```text
src/
  jf-jinxuan-ultralight.otf
  jf-jinxuan-book.otf
  jf-jinxuan-medium.otf
  jf-jinxuan-bold.otf
  jf-jinxuan-heavy.otf

dist/
  jf-jinxuan-ultralight/
    <hash>.woff2
    result.css
  jf-jinxuan-book/
  jf-jinxuan-medium/
  jf-jinxuan-bold/
  jf-jinxuan-heavy/
```

## Configure

Edit `build.js`:

- `FONT_FAMILY`: Family name used in generated CSS (default: `JinXuan`).
- `fonts`: The list of input fonts and weights. Example:

  ```js
  const fonts = [
    { file: "jf-jinxuan-ultralight.otf", weight: 100 },
    { file: "jf-jinxuan-book.otf",        weight: 300 },
    { file: "jf-jinxuan-medium.otf",      weight: 500 },
    { file: "jf-jinxuan-bold.otf",        weight: 700 },
    { file: "jf-jinxuan-heavy.otf",       weight: 900 },
  ];
  ```

- `chunkSize`: Target shard size in bytes (default: `70 * 1024`). Bigger chunks = fewer requests, smaller chunks = faster first paint.
- `testHtml`: Set to `true` if you want test HTML alongside CSS.
- `reporter`: Set to `true` to emit detailed reporter file.

Note: `cn-font-split` v7 API expects `input` to be a `Uint8Array` and `css.fontWeight` to be a string. This project already handles both.

## Integrate in Your Site

1. Host the generated `dist/` assets.
2. Import the `result.css` for the weights you use, for example:

   ```html
   <link rel="stylesheet" href="/dist/jf-jinxuan-book/result.css">
   <link rel="stylesheet" href="/dist/jf-jinxuan-medium/result.css">
   <link rel="stylesheet" href="/dist/jf-jinxuan-bold/result.css">
   ```

3. Use the family in CSS:

   ```css
   body {
     font-family: 'JinXuan', system-ui, -apple-system, sans-serif;
   }
   ```

Each `result.css` contains `@font-face` with multiple shard sources; the browser loads only the needed subsets.

## Troubleshooting

- Error: `Cannot read properties of undefined (reading 'byteLength')`
    - Cause: Passing a file path instead of a `Uint8Array` to `fontSplit`. Fixed here by reading the file and passing `new Uint8Array(...)`.
- Error: `Assertion failed: Expected string ...` from `google-protobuf`
    - Cause: `css.fontWeight` must be a string in v7. This project converts numbers to strings.
- Network issues when fetching binaries from GitHub (in some regions)
    - Try setting a mirror: `export CN_FONT_SPLIT_GH_HOST=https://ik.imagekit.io/github`
- Too many requests
    - Increase `chunkSize` to reduce the number of shards (trade-off: larger initial files).

## Scripts

```json
{
  "scripts": {
    "build": "node build.js"
  }
}
```

Run with:

```zsh
npm run build
```

## Notes

- Input fonts must be `.otf`/`.ttf` with glyph coverage you expect; `cn-font-split` subsetting is content-aware.
- The generated file names are hashed; treat them as build artifacts.
- The fonts themselves may be licensed; ensure you have rights to distribute them as webfonts.
