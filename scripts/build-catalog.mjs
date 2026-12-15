#!/usr/bin/env node
// Generates skills/index.json, the HTTP catalog OpenCode reads.
// Usage: node scripts/build-catalog.mjs [--check]
//   --check  exit 1 if skills/index.json is out of date (for CI)
import { createHash } from "node:crypto"
import { existsSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs"
import { dirname, join, relative } from "node:path"
import { fileURLToPath } from "node:url"

const root = join(dirname(fileURLToPath(import.meta.url)), "..", "skills")
const out = join(root, "index.json")

const walk = (dir) =>
  readdirSync(dir)
    .filter((name) => !name.startsWith("."))
    .flatMap((name) => {
      const full = join(dir, name)
      return statSync(full).isDirectory() ? walk(full) : [full]
    })

const skills = readdirSync(root)
  .filter((name) => statSync(join(root, name)).isDirectory() && existsSync(join(root, name, "SKILL.md")))
  .sort()
  .map((name) => {
    const dir = join(root, name)
    const files = walk(dir)
      .map((file) => relative(dir, file).split("\\").join("/"))
      .sort((a, b) => (a === "SKILL.md" ? -1 : b === "SKILL.md" ? 1 : a.localeCompare(b)))
    const hash = createHash("sha256")
    for (const file of files) hash.update(file).update(readFileSync(join(dir, file)))
    return { name, version: hash.digest("hex").slice(0, 12), files }
  })

const next = JSON.stringify({ skills }, null, 2) + "\n"

if (process.argv.includes("--check")) {
  const current = existsSync(out) ? readFileSync(out, "utf8") : ""
  if (current !== next) {
    console.error("skills/index.json is out of date. Run: node scripts/build-catalog.mjs")
    process.exit(1)
  }
  console.log(`skills/index.json is up to date (${skills.length} skills)`)
} else {
  writeFileSync(out, next)
  console.log(`Wrote skills/index.json (${skills.length} skills)`)
}
