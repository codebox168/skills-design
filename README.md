<a href="https://aiforui.dev/">
<img width="360" height="202" alt="opengraph-image 2" src="https://github.com/user-attachments/assets/84fca9a6-0b2b-4927-8f48-f3ce194a5c47" />
</a>

# Skills For Designers and Engineers

For designers and engineers to help them build better user interfaces.

Knowing whether you made a right choice when it comes to animations, or design in general, is hard. These skills aim to help you get to those right decisions faster.

They are based on my years of experience working at companies like Vercel and Linear.

All the skills here are a side-effect of domain-expertise. AI doesn’t replace such expertise, it amplifies what you can get out of it and makes you way better relative to others.

So learn to code, design, or develop expertise in any other field. It’s extremely valuable.

You can stay up to date with my skills here:

[Sign Up To The Newsletter](https://aiforui.dev/newsletter)

## Install

This is an [OpenCode](https://opencode.ai/docs/skills/) V2 port of [emilkowalski/skills](https://github.com/emilkowalski/skills). Pick one:

**0. Plugin (skills plus slash commands).** One line, installed from git:

```bash
opencode plugin add github:codebox168/skills-design
```

or in `opencode.jsonc`: `{ "plugins": ["github:codebox168/skills-design"] }`. The plugin registers all 22 skills and one slash command per skill, so `/animate a dropdown menu` attaches the `animate` skill to your request, the same as `@animate`. Options:

```jsonc
{
  "plugins": [
    {
      "package": "github:codebox168/skills-design",
      "options": { "commands": true, "commandPrefix": "" }, // e.g. "emil-" gives /emil-animate
    },
  ],
}
```

Don't combine the plugin with options 1 to 3 below. They register the same skill IDs.

**1. HTTP catalog (skills only, no code).** Add the catalog to your global `~/.config/opencode/opencode.jsonc`, or a project `opencode.jsonc`:

```jsonc
{
  "$schema": "https://opencode.ai/config.json",
  "skills": ["https://raw.githubusercontent.com/codebox168/skills-design/main/skills/"],
}
```

OpenCode downloads every skill listed in [`skills/index.json`](skills/index.json) and refreshes it when a skill's `version` changes. Config changes apply live, no restart needed.

**2. Local clone.**

```bash
git clone https://github.com/codebox168/skills-design.git ~/skills-design
```

```jsonc
{ "skills": ["~/skills-design/skills"] }
```

**3. Copy.** Copy any `skills/<id>/` folder into `.opencode/skills/` (project) or `~/.config/opencode/skills/` (global).

OpenCode advertises each skill to the model, which loads it when your request matches the description. To load one yourself, mention it by ID: `@animate`, `@review-animations`, and so on. A few skills (`review-animations`, `learn-taste`, `ask-emil`, `pick-ui-library`, `prototype`) set `disable-model-invocation: true`, so the model won't pick them on its own. Mention them with `@` to use them.

### Maintaining the catalog

After adding or editing a skill, regenerate the catalog and commit it:

```bash
node scripts/build-catalog.mjs
```

CI runs `node scripts/build-catalog.mjs --check` and fails when `skills/index.json` is stale.

### Credit

All skill content is by [Emil Kowalski](https://emilkowal.ski), MIT licensed. The "docs for this skill" links at the bottom of each skill, and the per-skill pages below, point to his [aiforui.dev](https://aiforui.dev/skills).

Every skill page at [aiforui.dev/skills](https://aiforui.dev/skills) shows when to use the skill, an example of the result, and prompts to try.

## Why use it?

Agents don’t have great taste

I have seen plenty of times that agents don’t pick the right ingredients for an animation. An `ease-in` easing for an enter animation when it’s supposed to be `ease-out` ([here’s why](https://emilkowal.ski/ui/7-practical-animation-tips#4.-choose-the-right-easing)). Or they choose a solid border instead of a semi-transparent shadow for your UIs.

All these small things compound and make your interface either amazing, or just... not that great.

As explained in [Agents with Taste](https://emilkowal.ski/ui/agents-with-taste), these skills list all the little mistakes agents can potentially make and explain how to fix them.

This is your shortcut to great interfaces. A shortcut to stand out in a sea of slop.

## Reference

- **[emil-design-eng](https://aiforui.dev/skills/emil-design-eng)** — The main skill that consists of mostly animation, but also some design advice.
- **[animate](https://aiforui.dev/skills/animate)** — Builds an animation from scratch while choosing the correct curve, duration, properties, and so on.
- **[animate-expo](https://aiforui.dev/skills/animate-expo)** — The same bar, for React Native and Expo: gestures, sheets, haptics, screen transitions, and keeping motion off the JS thread.
- **[review-animations](https://aiforui.dev/skills/review-animations)** — Review your animations in a strict way, based on my rules.
- **[improve-animations](https://aiforui.dev/skills/improve-animations)** — Audit all the animations in your codebase and get prioritized, self-contained plans that any agent can execute.
- **[find-animation-opportunities](https://aiforui.dev/skills/find-animation-opportunities)** — Search your UI for places that would genuinely benefit from motion, while also telling you what not to animate.
- **[remove-animations](https://aiforui.dev/skills/remove-animations)** — The opposite of finding opportunities: remove the animations your app doesn't need, think of motion on keyboard shortcuts, fade-ins on every section, and delay on every tooltip in a group.
- **[choreograph](https://aiforui.dev/skills/choreograph)** — Coordinate several elements that animate together: what leads, what follows, what runs in parallel, and what shouldn't move at all.
- **[animation-performance](https://aiforui.dev/skills/animation-performance)** — Fix animations that drop frames. It includes lots of subtle issues that most agents miss.
- **[animation-vocabulary](https://aiforui.dev/skills/animation-vocabulary)** — Get better animations from an AI by telling it exactly what you want by using the right words.
- **[apple-design](https://aiforui.dev/skills/apple-design)** — Apple’s principles for interface design and fluid motion, distilled from their WWDC design talks and translated for the web.
- **[gestures](https://aiforui.dev/skills/gestures)** — Build drag, swipe, and sheet interactions that track the finger 1:1, carry the speed of the release, and can be caught mid-animation.
- **[pick-ui-library](https://aiforui.dev/skills/pick-ui-library)** — Have your agent pick the right library for the task based on libraries I use and trust, instead of letting AI hand-roll a toast component or install an abandoned package.
- **[prototype](https://aiforui.dev/skills/prototype)** — Build multiple different versions of a UI piece you describe and go through them using a switcher.
- **[mobile-native](https://aiforui.dev/skills/mobile-native)** — Make your web app feel native on a phone: sticky hover states, tap highlight flashes, the 100vh bug, inputs that zoom the page, laggy taps, safe areas, and the rest of the small fixes that separate a website from an app.
- **[break-ui](https://aiforui.dev/skills/break-ui)** — Try to break the UI you built with worst-case data: long names, unusual emails, one-letter names, huge counts, empty lists, long labels.
- **[fix-layout-shift](https://aiforui.dev/skills/fix-layout-shift)** — Load every page on a slow connection at mobile and desktop widths, record every layout shift (on load and after interaction), fix the cause instead of the symptom, and get a before and after video of every fix.
- **[interrupt-ui](https://aiforui.dev/skills/interrupt-ui)** — Interrupt every animation in your app halfway, and fix the ones that jump, restart, or ignore your clicks.
- **[learn-taste](https://aiforui.dev/skills/learn-taste)** — Run it at the end of a session. It collects every design correction you made, including the edits you made yourself, and turns each one into a rule with its reason in your `DESIGN.md`, so the next agent doesn’t make the same mistake.
- **[ask-emil](https://aiforui.dev/skills/ask-emil)** — Not sure which skill to use? Describe your situation and it points you to the right skill, or the right sequence of them, from idea to shipped.
- **[ask-sonner](https://aiforui.dev/skills/ask-sonner)** — Your guide to working with [Sonner](https://sonner.emilkowal.ski), my toast library. Contains setup, styling, recipes, and fixes for the most common issues.
