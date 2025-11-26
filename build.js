import { fontSplit } from "cn-font-split";
import path from "path";
import fs from "fs";

const INPUT_DIR = "./src";
const OUTPUT_BASE = "./dist";
const FONT_FAMILY = "JinXuan";

const fonts = [
  { file: "jf-jinxuan-ultralight.otf", weight: 100 },
  { file: "jf-jinxuan-book.otf", weight: 300 },
  { file: "jf-jinxuan-medium.otf", weight: 500 },
  { file: "jf-jinxuan-bold.otf", weight: 700 },
  { file: "jf-jinxuan-heavy.otf", weight: 900 },
];

const run = async () => {
  if (!fs.existsSync(OUTPUT_BASE)) {
    fs.mkdirSync(OUTPUT_BASE, { recursive: true });
  }

  for (const font of fonts) {
    const inputPath = path.join(INPUT_DIR, font.file);
    if (!fs.existsSync(inputPath)) {
      console.warn(`File not found, skipping: ${path.resolve(inputPath)}`);
      continue;
    }
    console.log(`File exists, start processing: (Weight: ${font.weight})`);

    const folderName = font.file.replace(".otf", "");

    // cn-font-split v7 requires a Uint8Array buffer as input
    const inputBuffer = new Uint8Array(fs.readFileSync(inputPath).buffer);

    await fontSplit({
      input: inputBuffer,
      outDir: path.join(OUTPUT_BASE, folderName),
      css: {
        fontFamily: FONT_FAMILY,
        fontWeight: String(font.weight),
      },
      chunkSize: 70 * 1024,
      testHtml: false,
      reporter: false,
      silent: true,
    });

    console.log(`Done: ${folderName}`);
  }
  console.log("All fonts processed successfully!");
};

run();
