# Visual Replication Skill

A portable agent skill for reconstructing web interfaces from live references or screenshots using measured inspection and deterministic visual validation.

## What makes this version stronger

- Separates the visual source of truth from repository engineering constraints.
- Requires reference self-diff before judging local output.
- Combines functional, geometry, typography, and pixel validation.
- Uses progressive disclosure instead of one oversized instruction file.
- Includes explicit handling for locale, currency, fonts, experiments, dynamic feeds, and asset provenance.
- Includes an Angular adapter without making the core workflow framework-specific.
- Includes an executable Playwright + pixelmatch audit helper.
- Includes fresh-session skill evals to test triggering and output quality.
- Forbids unsupported “100%” or “pixel-perfect” claims.

## Directory

```text
visual-replication/
├── SKILL.md
├── README.md
├── assets/
│   ├── task-contract.template.md
│   ├── visual-audit.config.template.mjs
│   ├── visual-audit.template.md
│   └── visual-spec.template.md
├── references/
│   ├── angular-adapter.md
│   ├── dynamic-content.md
│   ├── failure-modes.md
│   ├── reference-inspection.md
│   ├── skill-evaluation.md
│   ├── sources.md
│   └── visual-validation.md
└── scripts/
    ├── README.md
    ├── run-visual-audit.mjs
    └── visual-audit-types.mjs
```

## Install for Codex

Project-scoped:

```bash
mkdir -p .agents/skills
cp -R /path/to/visual-replication .agents/skills/visual-replication
```

User-scoped:

```bash
mkdir -p ~/.agents/skills
cp -R /path/to/visual-replication ~/.agents/skills/visual-replication
```

Invoke explicitly with `$visual-replication`, or describe a matching visual-cloning task.

## Install for Claude Code

Project-scoped:

```bash
mkdir -p .claude/skills
cp -R /path/to/visual-replication .claude/skills/visual-replication
```

User-scoped:

```bash
mkdir -p ~/.claude/skills
cp -R /path/to/visual-replication ~/.claude/skills/visual-replication
```

Invoke with `/visual-replication`, or let Claude load it when the request matches the description.

## One canonical copy for both tools

A repository can keep one canonical directory and symlink the second location:

```bash
mkdir -p .agents/skills .claude/skills
cp -R /path/to/visual-replication .agents/skills/visual-replication
ln -s ../../.agents/skills/visual-replication \
  .claude/skills/visual-replication
```

Copy instead of symlink when cross-platform Git behavior matters.

## Recommended first task

Do not start with an entire commerce homepage. Start with:
1. announcement bar;
2. desktop header;
3. mobile header/drawer;
4. one repeated product card;
5. one product rail;
6. then integrate the full page.

For each task, fill in the contract and run the complete evidence loop.
