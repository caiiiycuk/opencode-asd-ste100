// asd-ste100 — OpenCode plugin.
//
// Appends rules.md to the system prompt of every model request, like ponytail
// does with its ruleset, and registers the upstream SKILL.md as the
// `asd-ste100` skill for explicit rewrites.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const directory = path.dirname(fileURLToPath(import.meta.url));
const rules = fs.readFileSync(path.join(directory, 'rules.md'), 'utf8');
const skillPath = path.join(directory, 'SKILL.md');
const [, frontmatter, body] = fs.readFileSync(skillPath, 'utf8').match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
// shortcut: reads only a one-line double-quoted description, switch to a YAML parser if upstream frontmatter changes shape
const description = frontmatter.match(/^description: "(.*)"$/m)[1];

export default {
  id: 'asd-ste100',
  async setup(ctx) {
    await ctx.skill.transform((editor) => {
      editor.add({ id: 'asd-ste100', name: 'asd-ste100', description, path: skillPath, content: body });
    });
    const addRules = (event) => event.system.push({ type: 'text', text: rules });
    await ctx.session.hook('context', addRules);
    await ctx.session.hook('compaction', addRules);
  },
};
