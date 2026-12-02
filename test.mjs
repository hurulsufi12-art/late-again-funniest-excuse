// Tests for the Late Again entry. Run: node test.mjs (from the entry dir).
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";

let passed = 0;
let failed = 0;
function check(name, ok) {
  if (ok) {
    passed++;
    console.log("PASS " + name);
  } else {
    failed++;
    console.log("FAIL " + name);
  }
}

// Gate: 1-159 chars, UTF-8, not only whitespace.
function gate(text) {
  if (typeof text !== "string") return false;
  if (text.length < 1 || text.length > 159) return false;
  if (text.trim().length === 0) return false;
  return true;
}

const drafts = {
  "D1 funeral": "../drafts/d1-funeral.txt",
  "D2 fire drill": "../drafts/d2-firedrill.txt",
  "D3 satnav": "../drafts/d3-satnav.txt",
  "D4 keys": "../drafts/d4-keys.txt",
  "D5 duck": "../drafts/d5-duck.txt",
  "spare coffee": "../drafts/spare-coffee.txt",
};
for (const [name, path] of Object.entries(drafts)) {
  const text = readFileSync(path, "utf8").replace(/\n$/, "");
  check("gate accepts " + name + " (" + text.length + " chars)", gate(text));
}

check("gate rejects empty", !gate(""));
check("gate rejects 160 chars", !gate("x".repeat(160)));
check("gate rejects whitespace-only", !gate("   \n\t "));
check("gate accepts 159 chars", gate("x".repeat(159)));
check("gate accepts 1 char", gate("x"));

// main.ts runs and writes exactly the winning D5 text.
execFileSync(process.execPath, ["main.ts"], { stdio: "ignore" });
const out = readFileSync("/output/entry.txt", "utf8");
const d5 = readFileSync("../drafts/d5-duck.txt", "utf8").replace(/\n$/, "");
check("main.ts writes exact D5 text", out === d5);
check("written output passes gate", gate(out));

// Stdlib-only: no env, network, eval, or dynamic code.
const src = readFileSync("main.ts", "utf8");
check("main.ts has no process.env", !src.includes("process.env"));
check("main.ts has no fetch", !src.includes("fetch"));
check("main.ts has no http", !src.includes("http"));
check("main.ts has no eval", !src.includes("eval"));
check("main.ts has no Function", !src.includes("Function"));
check("main.ts has no require", !src.includes("require"));
check("main.ts has no child_process", !src.includes("child_process"));
check("main.ts imports only node:fs", /from "node:fs"/.test(src) && !/from "(?!node:fs)[^"]*"/.test(src));

console.log("\n" + passed + " passed, " + failed + " failed");
process.exit(failed === 0 ? 0 : 1);
