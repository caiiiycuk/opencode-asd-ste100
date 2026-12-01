# opencode-asd-ste100

OpenCode plugin that keeps [ASD-STE100](https://www.asd-ste100.org/) (Simplified Technical English) writing rules on in every session.

The plugin does two things:

- It adds a short ruleset to the system prompt of every request. The ruleset is in [`rules.md`](rules.md).
- It registers the `asd-ste100` skill from [danyuchn/asd-ste100-skill](https://github.com/danyuchn/asd-ste100-skill) for explicit rewrites.

## Install

```sh
opencode plugin add github:caiiiycuk/opencode-asd-ste100#main
```

OpenCode follows the `main` branch and installs updates on startup and every 24 hours.

## Disable

Add `"-asd-ste100"` to `plugins` in `opencode.json(c)`.

## License

MIT. `SKILL.md`, `references/` and `examples/` come from [danyuchn/asd-ste100-skill](https://github.com/danyuchn/asd-ste100-skill) (MIT, Dustin Yuchen Teng).
