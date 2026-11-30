# ep01 handoff — 30 NOV 2026 (4K master complete & ready for YouTube upload)

## Where it stands
- **Package LOCKED:** "5-Minute Scalping Was No Better Than a Coin Flip" · thumbnails main `1 IN 93`, challenger `117,000 TRADES`.
- **Narration & Voice LOCKED:** `script_v2.md` (1,202 words, voice Reid). `config/voice.json` populated (`eleven_v4`, `stability: 0.0`, `similarity: 0.70`, `style: 0.0`, `speaker_boost: true`). **Audio APPROVED** by the owner (`Lumin-Studio/episodes/ep01/audio/master.wav`).
- **Review cuts:**
  - r1: `renders/ep01_review_720p_r1.mp4` (https://drive.google.com/file/d/12Oknt_piE0PB2YWJkC6ldPHeep5Yqkkh/view) — `75.7 MB`
  - r2: `renders/ep01_review_720p_r2.mp4` (https://drive.google.com/file/d/1t41-NrZ9lm0aELMXn2utzcb87ZrlV2TF/view) — `77.7 MB`, approved by owner.
- **4K Master COMPLETE (`render.yml` #46392244946, 6 runners):**
  - `renders/ep01_master_4k.mp4`: https://drive.google.com/file/d/1bZ-DGHErPMQdUSeQNoAunfOutzrPnYS5/view (`217.1 MB`, `13,037 of 13,037` frames, `3840×2160`, `master.wav` muxed).
- **YouTube Launch Package & Thumbnails Ready (`episodes/ep01/youtube_package.md`):**
  - Main Thumbnail (`1 IN 93`, `1280×720`): https://drive.google.com/file/d/13mAk-dVVlW6uRDKhLRYhEfJZqvOiBlSu/view (`398.3 KB`)
  - Challenger Thumbnail (`117,000 TRADES`, `1280×720`): https://drive.google.com/file/d/1vdPiWSGszWnivj5RNEYkYx-6bDyPF0Da/view (`269.1 KB`)
  - Captions: `episodes/ep01/ep01.srt`

## Owner Direction for Next Episodes (30 NOV 2026)
- **No app promo in the first few videos** — build broad crypto-futures audience and authority first with public `data.binance.vision` empirical tests.
- **Do NOT publish negative results about Lumin** (`lumin-app` is live on Play Store). Accordingly, `episodes/later-fill-gap/` (which audits historical Lumin fills as negative) stays parked/retired; `ep02` should instead cover **Limit Orders vs. Market Orders** (or **Stop Hunts / 24h Top Gainers**) strictly on public Binance data.

## How the pieces fit (for a fresh session)
- Film: `src/episodes/ep01/` (`Ep01.tsx` sections, `TradeChart.tsx`, `Thumbnails.tsx`, `kit.tsx`, `data.ts`). Every cue = `at("<spoken phrase>")`
  from `episodes/ep01/words.json`; a script change means re-align (`scripts/align_audio.py`) and the cues follow.
- Numbers: `data/stats/ep01_scalping.json` (`scripts/backtest_scalping.py`, klines from `scripts/fetch_universe.py`
  into gitignored `data/raw/`), sample trade `data/market/ep01_sample_trade.json` (`scripts/ep01_sample_trade.py`).
- Claims: `claims.csv` rows 1-25.
