// Run the Blender asset build headless, then pack the results.
//   node art/run-blender.mjs [group|name ...]
// Pinned: Blender 5.2.5 LTS from the machine's shared install; $BLENDER overrides the path,
// and the version is checked either way.
import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const blender = process.env.BLENDER || "C:/tools/blender/blender-5.2.5-windows-x64/blender.exe";
if (!existsSync(blender)) throw new Error(`Blender 5.2.5 LTS not found at ${blender} (set BLENDER to its blender.exe)`);
const version = execFileSync(blender, ["--version"], { encoding: "utf8" }).split("\n")[0].trim();
if (!/^Blender 5\.2\.5\b/.test(version)) throw new Error(`Need Blender 5.2.5 LTS at ${blender}, got "${version}"`);
const args = process.argv.slice(2);
execFileSync(blender, ["--background", "--factory-startup", "--python", path.join(root, "art", "build.py"), "--", ...args], {
  stdio: "inherit",
});
execFileSync(process.execPath, [path.join(root, "art", "pack.mjs"), ...args], { stdio: "inherit" });
