import { execSync } from "child_process";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");

console.log("Building for Netlify...");

try {
  console.log("Building Vite frontend...");
  execSync("npx vite build --outDir dist/public", {
    cwd: rootDir,
    stdio: "inherit",
  });

  console.log("Netlify build complete!");
} catch (error) {
  console.error("Build failed:", error);
  process.exit(1);
}
