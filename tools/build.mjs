import { cp, copyFile, mkdir, rm, stat } from "node:fs/promises";
import { resolve, dirname, basename } from "node:path";
import { fileURLToPath } from "node:url";
const root = resolve(fileURLToPath(new URL("..", import.meta.url)));
const output = resolve(root, "dist");
if (dirname(output) !== root || basename(output) !== "dist")
  throw new Error("Unsafe output directory");
await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
await copyFile(resolve(root, "index.html"), resolve(output, "index.html"));
for (const directory of ["src", "styles"])
  await cp(resolve(root, directory), resolve(output, directory), {
    recursive: true,
  });
const originalArt = new Set([
  "quartz.png",
  "amethyst.png",
  "reactor.png",
  "motor.png",
]);
await cp(resolve(root, "assets"), resolve(output, "assets"), {
  recursive: true,
  filter: (source) => !originalArt.has(basename(source)),
});
const required = [
  "index.html",
  "src/main.js",
  "styles/base.css",
  "styles/game.css",
  "styles/menu.css",
  "styles/guide.css",
  "styles/responsive.css",
  "assets/quartz.webp",
  "assets/amethyst.webp",
  "assets/reactor.webp",
  "assets/motor.webp",
  "assets/favicon.svg",
];
for (const file of required) {
  if (!(await stat(resolve(output, file))).isFile())
    throw new Error("Missing release file: " + file);
}
console.log(
  "Production release ready in dist/ with " +
    required.length +
    " required files verified.",
);
