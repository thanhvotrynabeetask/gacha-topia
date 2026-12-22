# AGENTS.md — Gacha Topia

## Context Pointers
- **Asset pipeline, `assets/`, `raw_form*.png`, sprite redesigns, `batch_sprite_pipeline.mjs`, or resuming work on another machine:** read [docs/ASSET_PIPELINE_HANDOFF.md](docs/ASSET_PIPELINE_HANDOFF.md) first before editing any asset folder or running batch commands.
- **Admin visual manager & `/api/admin/*` routes:** read [docs/ADMIN_VISUAL_GUIDE.md](docs/ADMIN_VISUAL_GUIDE.md).

## Hard Guardrails
- Never delete, overwrite, or re-init existing folders in `assets/batch/S-tier/` or user-provided `raw_form*.png` files; keep `--init` idempotent.
- Never draw fake geometric sprites (SVG/Pillow/Canvas shapes) as substitutes for missing `raw_form1..3.png`.
- Never wire `stageSprites` / `stageAvatars` into `src/data/creatures.json` or copy files into `public/sprites/` for any creature that has not passed all 8 QA asserts.
- On Windows PowerShell 5.1, use `npm.cmd` / `npx.cmd` instead of `npm` / `npx` and avoid `&&` / `||` chaining.
