# ep01 handoff — 30 NOV 2026 (r2 720p review cut rendered; awaiting 4K gate approval)

## Where it stands
- **Package LOCKED:** "5-Minute Scalping Was No Better Than a Coin Flip" · thumbnails main `1 IN 93`, challenger `117,000 TRADES`.
- **Narration & Voice LOCKED:** `script_v2.md` (1,202 words, voice Reid). `config/voice.json` populated (`eleven_v4`, `stability: 0.0`, `similarity: 0.70`, `style: 0.0`, `speaker_boost: true`). **Audio APPROVED** by the owner.
  Drive `Lumin-Studio/episodes/ep01/audio/`: `master.wav` (-14.00 LUFS, -2.4 dBTP), `vo.wav` (enhanced), `vo_raw.wav`, take `blocks/ep01_b01.mp3`.
- **Review cut round 1:** `renders/ep01_review_720p_r1.mp4`
  (https://drive.google.com/file/d/12Oknt_piE0PB2YWJkC6ldPHeep5Yqkkh/view) — 13,037 frames, 7:14.
- **Review cut round 2 RENDERED & UPLOADED (`render.yml` #46385096605):** `renders/ep01_review_720p_r2.mp4`
  (https://drive.google.com/file/d/1t41-NrZ9lm0aELMXn2utzcb87ZrlV2TF/view) — `13,037 of 13,037` frames, 7:14 (`77.7 MB`, `master.wav` muxed). Includes `TerminalChrome`, `BackgroundTape`, and scaled non-chart cards (`4c06c13`).
- **YouTube Launch Package Prepared (on PR branch `feat/ep01-youtube-package`):**
  - `src/episodes/ep01/Thumbnails.tsx` + `src/Root.tsx`: `Ep01ThumbMain` (`1 IN 93`) and `Ep01ThumbChallenger` (`117,000 TRADES`) at `1280×720`.
  - `episodes/ep01/youtube_package.md`: title, description (disclaimer, `data.binance.vision` citation, exact `B` chapter timestamps), `ep01.srt` reference, and pinned comment teasing `ep02` (`later-fill-gap`).

## Open questions for the owner
1. **HARD 4K GATE:** Watch `ep01_review_720p_r2.mp4` (https://drive.google.com/file/d/1t41-NrZ9lm0aELMXn2utzcb87ZrlV2TF/view) and confirm explicit approval for the 4K master (and/or merge of `feat/ep01-youtube-package`).
2. 2:20 `"Mac-D, zero"` — confirm by ear on `ep01_master_listen.mp3` / `ep01_review_720p_r2.mp4` (keep if clean).
3. Music bed + soft sound cues: optional (`master.wav` untouched for r2).

## Next steps (only after explicit owner approval)
1. Merge `feat/ep01-youtube-package` PR into `main` and upload the two `1280×720` thumbnail PNGs to Drive.
2. Run 4K master once: `modal.yml` task `render`, composition `Ep01`, scale `1`, workers `30`, audio `master.wav` (est. under $1 against Modal's $30/mo credit).
3. Publish YouTube launch package using `episodes/ep01/youtube_package.md` + `episodes/ep01/ep01.srt` + Test & Compare thumbnails.

## How the pieces fit (for a fresh session)
- Film: `src/episodes/ep01/` (`Ep01.tsx` sections, `TradeChart.tsx`, `Thumbnails.tsx`, `kit.tsx`, `data.ts`). Every cue = `at("<spoken phrase>")`
  from `episodes/ep01/words.json`; a script change means re-align (`scripts/align_audio.py`) and the cues follow.
- Numbers: `data/stats/ep01_scalping.json` (`scripts/backtest_scalping.py`, klines from `scripts/fetch_universe.py`
  into gitignored `data/raw/`), sample trade `data/market/ep01_sample_trade.json` (`scripts/ep01_sample_trade.py`).
- Claims: `claims.csv` rows 1-25.
