import { execSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
const fail = [];
const pkg = JSON.parse(readFileSync("package.json", "utf8"));
const nodeMajor = Number(process.versions.node.split(".")[0]);
if (nodeMajor !== 24) fail.push(`Node 24 required, found ${process.versions.node}`);
try {
  const pnpm = execSync("pnpm --version", { encoding: "utf8" }).trim();
  if (!pnpm.startsWith("12.")) fail.push(`pnpm 12 required, found ${pnpm}`);
} catch { fail.push("pnpm not found"); }
if (!existsSync("pnpm-lock.yaml")) fail.push("pnpm-lock.yaml missing");
if (pkg.packageManager !== "pnpm@12.31.0") fail.push("packageManager pin changed");
if (fail.length) { console.error(fail.join("\n")); process.exit(1); }
console.log("preflight ok");
