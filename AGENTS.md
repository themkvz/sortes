# Project guide

Sortes is a pseudo-tarot reading app for developers.

- Remix 3 on Bun. Use first-party Remix APIs for app code: start with
  `./.agents/skills/remix/SKILL.md` and the version-matched docs in `node_modules/remix/INDEX.md`.
  Bun is the intentional exception for the runtime and tooling (`bun test`, `bun lint`,
  `bun fmt`, `bun check`); do not substitute npm, Node or `remix test` instructions.
- `bun run verify` must pass before push.
- `app/domain/tarot/` is pure TypeScript: no UI or Node imports.
- `app/**/public/**` and `app/domain/tarot/**` are served to the browser. Never import
  server-only code there.
- New features start as an OpenSpec change (`/opsx:*`).
- Read `design/design.pen` only with the pencil MCP tools. When the mock and the spec in
  `openspec/specs/` disagree, the spec wins.
