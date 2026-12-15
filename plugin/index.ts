import { readdirSync, readFileSync, existsSync } from "node:fs"
import { fileURLToPath } from "node:url"
import { join } from "node:path"
import { Plugin, Skill } from "@opencode/plugin"

// Registers every skills/<id>/SKILL.md in this package as an OpenCode skill, and
// (unless disabled) one slash command per skill, so `/animate dropdown` works
// next to `@animate`.
//
// Options (opencode.jsonc):
//   { "package": "opencode-emil-skills", "options": { "commands": true, "commandPrefix": "" } }

const skillsDir = fileURLToPath(new URL("../skills/", import.meta.url))

type Entry = {
  id: string
  name: string
  description: string
  autoinvoke: boolean
  path: string
  content: string
}

// Minimal frontmatter reader: the skills here only use single-line `key: value` fields.
function parse(source: string) {
  const match = source.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/)
  if (!match) return { meta: {} as Record<string, string>, body: source }
  const meta: Record<string, string> = {}
  for (const line of match[1].split(/\r?\n/)) {
    const field = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/)
    if (field) meta[field[1]] = field[2].trim().replace(/^["']|["']$/g, "")
  }
  return { meta, body: match[2] }
}

function load(): Entry[] {
  return readdirSync(skillsDir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && existsSync(join(skillsDir, entry.name, "SKILL.md")))
    .map((entry) => {
      const path = join(skillsDir, entry.name, "SKILL.md")
      const { meta, body } = parse(readFileSync(path, "utf8"))
      return {
        id: entry.name,
        name: meta.name || entry.name,
        description: meta.description ?? "",
        autoinvoke: meta["disable-model-invocation"] !== "true",
        path,
        content: body.trim(),
      }
    })
    .sort((a, b) => a.id.localeCompare(b.id))
}

export default Plugin.define({
  id: "emil",
  async setup(ctx) {
    const entries = load()

    await ctx.skill.transform((editor) => {
      for (const skill of entries) {
        editor.add({
          id: Skill.ID.make(skill.id),
          name: Skill.Name.make(skill.name),
          description: skill.description,
          autoinvoke: skill.autoinvoke,
          path: Skill.Info.fields.path.make(skill.path),
          content: skill.content,
        })
      }
    })

    if (ctx.options.commands === false) return

    const prefix = typeof ctx.options.commandPrefix === "string" ? ctx.options.commandPrefix : ""

    await ctx.command.transform((editor) => {
      for (const skill of entries) {
        editor.add({
          name: `${prefix}${skill.id}`,
          description: skill.description.split(/(?<=\.)\s/)[0],
          execute: async ({ sessionID, prompt, delivery }) => {
            const request = prompt.text?.trim()
            await ctx.session.prompt({
              ...prompt,
              sessionID,
              // Attach the skill explicitly (same as an `@id` mention) instead of asking in prose.
              text: request || `Apply the ${skill.id} skill to this project.`,
              skills: [...(prompt.skills ?? []), { id: Skill.ID.make(skill.id) }],
              delivery,
            })
          },
        })
      }
    })
  },
})
