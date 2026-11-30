# AGENTS.md — Lumin Studio (Google Antigravity Project Instructions)

> **Purpose:** Always-on workspace rules for Google Antigravity (`AGENTS.md` is Antigravity's equivalent of `CLAUDE.md`; keep this file at the repository root with no YAML frontmatter).
> **Status:** Verified against live repository `mkmk749278/lumin-studio` (`main` + `ccr-6fc2220d-ayp4fk`) on 2026-11-30 IST.

---

## 0. Hard Git, PR, Render & Continuity Gates (Owner-Mandated)

1. **NEVER commit or push directly to `main`.**
   - Always create a new feature branch (e.g., `git checkout -b <type>/<topic>`), commit changes there, push the feature branch, open a Pull Request (`gh pr create --base main`), and **wait for explicit owner approval before merging**.
2. **NEVER trigger `render.yml` (`gh workflow run`) or any deploy/render workflow (`modal.yml`, etc.) until:**
   - The corresponding PR is **merged into `main`**, **AND**
   - The owner **explicitly approves** triggering that specific render/workflow run.
3. **NEVER edit, overwrite, or delete `CLAUDE.md`.**
   - Keep `CLAUDE.md` untouched as Claude Code's instruction file. Update shared continuity/handoff docs (`episodes/<id>/handoff.md`) via PR after changes so Claude Code and Antigravity stay in sync.
4. **Active Branch Status (`mkmk749278/lumin-studio`):**
   - `origin/HEAD` currently points to `origin/ccr-6fc2220d-ayp4fk` (`7c6fc45`, Claude Code session branch from 2026-11-23 containing `.github/workflows/`, `channel/`, `config/`, `data/`, `episodes/`).
   - `main` sits on top of `ccr-6fc2220d-ayp4fk` with PRs `#1` and `#2` from `ccr-e79a507b-gadqob` (`d020948`, `0777648` — Gemini handoff bus), `4c06c13` (`ep01` r2 visual polish: `TerminalChrome`, `BackgroundTape`, card scaling, `config/voice.json`, `episodes/ep01/handoff.md`), and `e7eeb02` (initial `AGENTS.md`).
   - Always branch off `main` for new PRs (`gh pr create --base main`).

---

## 1. Project Identity & Ecosystem Boundary

- **Repository (`mkmk749278/lumin-studio`):** Programmatic Remotion + Python video production studio and quantitative backtest/content research bench for the **Lumin Futures** YouTube channel (the media/forensics arm for **Lumin: Crypto Signals**).
- **Market Scope:** Binance USD-M perpetual futures across ~75 large/mid-cap pairs (93 pairs in `data/market/universe_20261123.json`) plus high-volatility 24h top gainers/losers.
- **Channel Identity & Brand Isolation (Hard Line):**
  - Clinical, data-first **quant-desk futures forensics** (institutional desk look). Zero hype, zero price targets, zero "crypto guru" energy. Global English, USD/USDT only, no regional framing.
  - Channel name **Lumin Futures** (owner, 23 NOV 2026): said once after the cold open (`"This is Lumin Futures."`) and once at the close. Logo/banner live in `src/brand/` (`BrandLogo` 800×800, `BrandBanner` 2560×1440).
  - **100% isolated** from any other channel or personal brand. Nothing in code, visuals, descriptions, comments, or Gemini handoffs may name or cross-promote another channel, repo, or person. Voice **Reid** is used by this channel only.
- **Sibling Repositories (NOT inside `lumin-studio`):**
  - `mkmk749278/360-v2`: Backend Python signal engine (`src/analyst_walk.py`, `src/order_flow.py`, `src/signal_quality.py`, `src/trade_monitor.py`).
  - `mkmk749278/360ce-ops`: Ops Panel (`ops.luminapp.org`).
  - `mkmk749278/lumin-app`: Flutter Android client (`org.luminapp.lumin`).

---

## 2. Session & Continuity Discipline

1. **Read before acting:** Read `CLAUDE.md`, `AGENTS.md`, and the active episode's `episodes/<id>/brief.md` and `episodes/<id>/handoff.md` (currently `episodes/ep01/brief.md` and `episodes/ep01/handoff.md`).
2. **Feature-branch PR flow:** Develop on a feature branch off `main`, open a PR (`gh pr create --base main`), and wait for explicit owner approval before merging. Every push/merge to `main` triggers `.github/workflows/drive-backup.yml`.
3. **Time & Date Formatting:** Chat timestamps to the owner are **IST** (`UTC + 5:30`, e.g., `11:00 AM IST`). Files and on-screen dates stay **UTC**, day-first (`05 JAN 2026`).
4. **Mobile-First Owner Workflow:** The owner works only from an Android phone. Every script must be headless CLI with clear stdout progress, and deliverables must open cleanly on mobile (Drive view links, downloadable files, click-to-copy blocks).
5. **Permanent Rules:** Rules migrated from `CLAUDE.md` are permanent; change one only with explicit owner approval, noting the reason beside it.

---

## 3. Repository Map & Verified Tooling

### Directory Layout
- `.github/workflows/` — `render.yml` (manual `workflow_dispatch`, <=6 runners, muted H.264 chunks + single WAV mux -> Drive), `modal.yml` (manual `workflow_dispatch`, `enhance` | `render` on Modal), `drive-backup.yml` (push to `main` + manual `workflow_dispatch` -> bundles all branches/tags to Drive `_Backups/lumin-studio/`).
- `channel/` — `description.md` (YouTube channel copy and keywords for Lumin Futures).
- `config/` — `voice.json` (`Reid`, voice ID `1PdyZcb9N22kC6entd5C`, `eleven_v4`, `stability: 0.0`, `similarity: 0.70`, `style: 0.0`, `speaker_boost: true`).
- `data/` — Deterministic cached inputs (`data/market/`: `ep01_sample_trade.json`, `sample_btcusdt_15m.json`, `sample_btcusdt_funding_2026-10.json`, `universe_20261123.json`; `data/stats/`: `ep01_fill_gap.json`, `ep01_scalping.json`). `data/raw/` is gitignored.
- `episodes/` — `_template/` (`brief.md`, `claims.csv`, `script.md`), `ep01/` (`brief.md`, `claims.csv`, `script.md`, `script_v2.md`, `words.json`, `ep01.srt`, `handoff.md`, `vo/`), and `later-fill-gap/` (`brief.md`, `claims.csv`, `research.md`, `script.md` — parked).
- `src/` — Remotion 4 (`4.0.534`) + React 19 (`19.2.3`) + TypeScript (`5.9.3`) video studio:
  - `src/index.ts`, `src/Root.tsx` — Compositions: `FuturesLabLong` (`3840x2160@30`), `TradeAutopsyShort` (`1080x1920@30`), `LuminDemo` (`1920x1080@30`, 5s smoke test), `Ep01` (`3840x2160@30`, `withAudio: false` default), `BrandLogo` (`800x800`), `BrandBanner` (`2560x1440`).
  - `src/theme/tokens.ts` — Design tokens (`canvas`, `panel`, `bull`, `bear`, `telemetry`, `warning`, `fonts`, `FPS = 30`).
  - `src/brand/` — `BrandLogo.tsx`, `BrandBanner.tsx`, `Monogram.tsx`.
  - `src/components/` — `TerminalBackdrop.tsx`, `TerminalChrome.tsx`, `BackgroundTape.tsx`, `CandleReplay.tsx`, `DatasetChart.tsx`, `LiquidityOverlay.tsx`, `LuminAlertCard.tsx`, `KineticCallout.tsx`, `DisclaimerFooter.tsx`.
  - `src/compositions/` — `FuturesLabLong.tsx`, `TradeAutopsyShort.tsx`, `LuminDemo.tsx`.
  - `src/episodes/ep01/` — `Ep01.tsx`, `TradeChart.tsx`, `kit.tsx`, `data.ts`.
  - `src/lib/` — `Stage.tsx`, `cues.ts` (`cueFrame`), `fonts.ts`, `market.ts`.
  - `src/demo/derive.ts` — Demo derivation helpers.
- `scripts/` — Headless Python & Node automation:
  - Market data & research: `fetch_market_data.py`, `fetch_universe.py`, `backtest_scalping.py`, `ep01_sample_trade.py`, `analyze_dataset.py`, `analyze_ops_export.py`, `yt_demand.py`.
  - Voice & audio: `vo_blocks.py`, `vo_enhance.py`, `align_audio.py`, `audio_master.py`, `captions.py`.
  - Render & ops: `composition_meta.mjs`, `gdrive.sh`, `gemini_handoff.sh`, `termux_secrets.sh`.
- `prompts/gemini_handoff.md` — Templates for the 7+1 Gemini Drive+Gmail review gates.
- `research/demand-2026-11-23/` — YouTube topic demand probe outputs.
- `public/fonts/` — Vendored OFL `Inter` and `JetBrainsMono` `.woff2` fonts (~190 KB, the only binary assets tracked in git).
- `modal_render.py` & `modal_gpu.py` — Modal serverless CPU fan-out renderer and T4 Resemble Enhance worker.

### Verified Setup, Lint & Commands
- **Node / TypeScript (`package.json`):**
  - Install dependencies: `npm ci --no-audit --no-fund`
  - Typecheck (`tsconfig.json`, strict mode): `npm run typecheck` (runs `tsc --noEmit`)
  - Bundle / still / render / studio: `npm run bundle`, `npm run still`, `npm run render`, `npm run studio`
  - *Windows PowerShell note:* If PowerShell ExecutionPolicy blocks `npm.ps1` / `npx.ps1`, invoke `npm.cmd` and `npx.cmd`.
  - *Headless cloud / local Chrome note:* Pass `--browser-executable=$B` when Remotion's browser download is blocked or using an existing Chrome binary; on Modal/CI, `npx remotion browser ensure` is baked in.
- **Python Environments:**
  - Modal orchestration (`requirements.txt`): `pip install -r requirements.txt` (`modal==1.6.4`).
  - Forced alignment (`requirements-align.txt`): `pip install -r requirements-align.txt --index-url https://download.pytorch.org/whl/cpu` (`torch==2.8.0`, `torchaudio==2.8.0`, `numpy`).
  - Local Resemble Enhance fallback (`requirements-enhance.txt`): dedicated Python 3.11 venv (`.venv-enhance`) pinning `torch==2.1.1`, `numpy==1.26.2`, `deepspeed==0.12.4`, `resemble-enhance==0.0.1` (`git-lfs` required).
  - Syntax check all Python files: `python -m py_compile modal_gpu.py modal_render.py scripts/*.py` (in PowerShell, pass the expanded file list `(Get-ChildItem scripts\*.py).FullName`).
- **Baseline checks:** No dedicated `pytest`, `vitest`, or ESLint config exists in this repo yet. Run `tsc --noEmit`, `npm run bundle`, and Python `py_compile` before opening a PR.

---

## 4. Infrastructure & Media Guardrails (Non-Negotiable)

### A. GitHub Actions (`.github/workflows/`)
- **`render.yml` (manual `workflow_dispatch` only — NEVER `on: push`, NEVER run without PR merged + explicit owner approval):**
  - Max **6 runners**, review cuts at 720p (`scale=0.3333333333333333`) or 1080p (`scale=0.5`), 4K master once per episode after owner approval.
  - Pipeline: `plan` (`remotion bundle` + `scripts/composition_meta.mjs`) → `render` (chunks `--muted --codec=h264 --crf=16 --pixel-format=yuv420p --gl=swangle`) → `join` (`ffmpeg` lossless concat + single master WAV mux `-c:a aac -b:a 320k` + `ffprobe` frame-count assertion) → upload to Drive `Lumin-Studio/episodes/<id>/renders/`.
- **`modal.yml` (manual `workflow_dispatch` only, requires explicit owner approval):** Orchestrates `task: enhance` (`scripts/vo_enhance.py --backend modal` on Modal T4 GPUs) or `task: render` (`modal_render.py`).
- **`drive-backup.yml` (on push to `main` + manual `workflow_dispatch`):** Bundles all branches and tags into dated + `latest.bundle` and uploads to Drive `_Backups/lumin-studio/`.
- **Public repo security:** `mkmk749278/lumin-studio` is **public**. Never echo secrets (`GDRIVE_RCLONE_TOKEN`, `MODAL_TOKEN_ID`, `MODAL_TOKEN_SECRET`) or commit raw datasets (`data/raw/`).

### B. Modal (`modal==1.6.4`)
- Workspace has $30/month free credit with a **hard $29 monthly usage limit**. State the estimated cost before running a large Modal job and ask before anything that could pass the free credit.
- Use `modal.Image.add_local_dir(..., ignore=[...])` / `add_local_file(...)` — never `modal.Mount` or `Image.copy_local_dir`.
- Keep `scaledown_window=2` and plain `@app.function` only — never Sandboxes, `non_preemptible=True`, or pinned `region`.
- Bundle once onto `lumin-render-vol`, fan out video-only `--muted` chunks (`cpu=4.0, memory=8192`) via `.starmap()`, and mux the single mastered WAV once in `stitch_master` (prevents AAC seam clicks).

### C. Google Drive & Repo Hygiene
- All heavy media (takes, enhanced audio, renders, raw datasets) lives in Drive folder **`Lumin-Studio`** (`LUMIN_DRIVE_FOLDER_ID=1d6YOipH7yiKxiBOZTNzNhBF2X229XZsC`) via `scripts/gdrive.sh up|pull|sync|ls`. Never write to any other Drive folder.
- Never commit `*.mp4`, `*.mov`, `*.wav`, `*.mp3`, `data/raw/`, `.env*`, or `episodes/*/assets|audio/`. Vendored fonts in `public/fonts/` are the only tracked binaries.

---

## 5. Market Data, Visual System & Editorial Rules

1. **Geo-Block-Safe Market Data (`scripts/fetch_market_data.py`):**
   - US cloud IPs receive HTTP 451 from `fapi.binance.com` and 403 from `api.bybit.com`. Primary source is `data.binance.vision` archives; only current UTC day falls back to live REST (`fapi` → Bybit linear → OKX swap), logged in `meta.sources`.
   - Remotion renders must read **only** static JSON in `data/market/` and `data/stats/` imported at build time. Never make HTTP calls inside a render frame; always drop the still-forming bar.
2. **Visual System (`src/theme/tokens.ts`):**
   - Strict palette (`canvas #070B12`, `panel #0D131F`, `hairline #1E293B`, `grid #162032`, `bull #10B981`, `bear #F43F5E`, `telemetry #22D3EE`, `warning #F59E0B`, `text #F8FAFC`, `muted #94A3B8`).
   - Typography: `Inter` (headlines) + `JetBrains Mono` with `tabular-nums` for prices, times, %, and PnL.
   - Pure-function determinism: no CSS keyframes, no `Math.random()`, no `Date.now()`. Continuous visual evolution (no static chart > 1.5s).
   - Semantic 1:1 lock: spoken events trigger visuals within 100 ms via `cueFrame()` / `at()` from `episodes/<id>/words.json`, never hand-typed frames.
   - Safe zones: Long-form keeps the final 15s (`END_SCREEN`) clear of critical text/data; Shorts keep bottom 22% and right 15% clear (`SHORT_SAFE`).
   - Honesty labels: any illustrative setup/level not from a logged signal or cited record must display `ILLUSTRATIVE — NOT A LOGGED SIGNAL` or `ILLUSTRATIVE VALUES`.
3. **Editorial, Audio & Compliance:**
   - **Packaging first:** Lock title (< 60 chars, no colons), 2–3 word thumbnail, and 0:00–0:15 click-contract in `brief.md` before scripting.
   - **Evidence & Facts Gate (`claims.csv`):** Every number, date, and name on screen or in narration needs a `claims.csv` row with verified source. Dataset metrics come solely from `analyze_dataset.py` (or `backtest_scalping.py` / `analyze_ops_export.py`) outputs cited by file and input SHA-256. Never fabricate numbers or imply live performance from a backtest/counterfactual.
   - **Units:** PnL % leads; R is shown beside it, never alone. Always disclose gross vs. net of fees.
   - **Narration & Mastering:** `scripts/vo_blocks.py` packs script into `<=10,000`-char blocks; `scripts/vo_enhance.py` enhances takes on Modal T4; `scripts/align_audio.py` generates `words.json`; `scripts/audio_master.py` masters to **-14 LUFS, -1.5 dBTP** (bed at -25 LUFS ducked). Never mention "AI voice" or ElevenLabs in public copy.
   - **Compliance footer & description line:** `Market and execution analysis for educational purposes only. Perpetual futures carry high risk of liquidation.` (`DisclaimerFooter` on every chart segment).
4. **Gemini Handoff Bus (`scripts/gemini_handoff.sh`, `prompts/gemini_handoff.md`):**
   - Seven first-pass review gates (`research`, `narration-review`, `fact-check`, `audio-audit`, `cut-audit`, `fresh-facts`, `analytics-audit` + `second-opinion`) routed via Drive `episodes/<id>/handoff/` and `[GEMINI-HANDOFF]` email.
   - Treat Gemini's reply (`episodes/<id>/review/gemini_<task>.md`) as a list of leads — verify every point against code, `words.json`, and a rendered still in `review/gemini_<task>_check.md`.
   - **Hard stop:** Never run a 4K master render before the Gemini `cut-audit` is verified and the owner explicitly approves the review cut.
5. **Non-Negotiable Trading / Money-Path Guardrail (Cross-Repo Rule):**
   - Never alter live signal emission thresholds, risk-plan geometry, stop-loss/take-profit rules, or subscriber execution paths in sibling engine repos (`360-v2`, `360ce-ops`, `lumin-app`) without explicit owner sign-off, and never credit unfilled limit orders with market counterfactual profits in realized EV reporting.

---

## 6. Current Active Priorities (As of 2026-11-30 IST)

- **PR & Render Discipline:** All edits go via feature branch + PR to `main`; wait for explicit owner approval before merging PRs or triggering `render.yml` / `modal.yml`.
- **`ep01` (Active Episode — see `episodes/ep01/handoff.md`):**
  - Package (`5-Minute Scalping Was No Better Than a Coin Flip`), narration (`script_v2.md`), voice settings (`config/voice.json`), and audio (`master.wav`) are locked/approved.
  - Round 2 visual polish (`TerminalChrome`, `BackgroundTape`, card scaling) is on `main` (`4c06c13`), awaiting explicit owner approval to run `render.yml` for `ep01_review_720p_r2.mp4`, followed by owner cut approval, 4K Modal master (`modal.yml`), and YouTube launch package.
- **`later-fill-gap` (`ep02` candidate):** Parked in `episodes/later-fill-gap/` until `ep01` ships.
