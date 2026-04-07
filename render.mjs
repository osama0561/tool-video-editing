import { execSync } from "child_process";
import { existsSync } from "fs";

const composition = process.argv[2] || "BRollOverlay";
const outputPath = process.argv[3] || `out/${composition}-output.mp4`;

if (!existsSync("public/input-short.mp4")) {
  console.error("Error: public/input-short.mp4 not found!");
  console.error("Copy your short to: public/input-short.mp4");
  process.exit(1);
}

console.log(`Rendering ${composition}...`);
execSync(
  `npx remotion render ${composition} ${outputPath} --codec h264`,
  { stdio: "inherit" }
);
console.log(`Done! Output: ${outputPath}`);
