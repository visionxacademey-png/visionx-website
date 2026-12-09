import { spawnSync } from "node:child_process";
import { createRequire } from "node:module";
import path from "node:path";

const require = createRequire(import.meta.url);
const nextBin = require.resolve("next/dist/bin/next");
const args = process.argv.slice(2);
const command = args[0];

const env = { ...process.env };
let extraArgs = [];

if (process.platform === "win32" && (command === "dev" || command === "build")) {
  let nativeWorks = false;
  try {
    require("@next/swc-win32-x64-msvc");
    nativeWorks = true;
  } catch {
    nativeWorks = false;
  }

  if (!nativeWorks) {
    try {
      const wasmPkg = require.resolve("@next/swc-wasm-nodejs/package.json");
      env.NEXT_TEST_WASM_DIR = path.dirname(wasmPkg);
      if (!args.includes("--webpack") && !args.includes("--turbo")) {
        extraArgs = ["--webpack"];
      }
    } catch {
      // Fall back to default Next.js behavior if WASM package is absent
    }
  }
}

const result = spawnSync(
  process.execPath,
  [nextBin, ...args, ...extraArgs],
  { stdio: "inherit", env }
);

process.exit(result.status ?? 1);
