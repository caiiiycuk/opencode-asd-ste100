import assert from 'node:assert/strict';
import plugin from './index.mjs';

const skills = [];
const hooks = {};
await plugin.setup({
  skill: { transform: async (fn) => fn({ add: (skill) => skills.push(skill) }) },
  session: { hook: async (name, fn) => { hooks[name] = fn; } },
});

assert.equal(plugin.id, 'asd-ste100');
assert.equal(skills.length, 1);
assert.equal(skills[0].name, 'asd-ste100');
assert.ok(skills[0].description.length > 50);
assert.ok(skills[0].content.startsWith('\n# Simplified Technical English'));

for (const name of ['context', 'compaction']) {
  const event = { system: [] };
  hooks[name](event);
  assert.equal(event.system.length, 1, name);
  assert.ok(event.system[0].text.startsWith('# ASD-STE100 writing rules'), name);
}
console.log('ok');
