# ep01 — YouTube Launch Package

> **Status:** Prepared on feature branch for owner review; upload after `ep01_review_720p_r2.mp4` approval and 4K master render (`modal.yml`).
> **Brand check:** Lumin Futures only · zero AI/voice tool mentions · USD/USDT units · verified against `episodes/ep01/claims.csv`, `episodes/ep01/words.json`, and `src/episodes/ep01/Ep01.tsx`.

---

## Title (48 chars)

```text
5-Minute Scalping Was No Better Than a Coin Flip
```

## Thumbnails (YouTube Test & Compare · 1280 × 720)

- **Main (`Ep01ThumbMain`):** `1 IN 93` (`out/ep01_thumb_main.png` / Drive `ep01_thumb_main.png`)
- **Challenger (`Ep01ThumbChallenger`):** `117,000 TRADES` (`out/ep01_thumb_challenger.png` / Drive `ep01_thumb_challenger.png`)

## Captions

- Upload `episodes/ep01/ep01.srt`

---

## Description (Click-to-Copy)

```text
We tested the three most common five-minute crypto futures scalping rules — EMA 9/21, RSI 30/70, and MACD with an EMA 200 trend filter — against a random coin flip across 117,634 trades on 93 Binance USD-M perpetual pairs. Before fees, every rule sat inside the coin flip's statistical range; after a 0.07% round-trip fee, only 1 of 93 pairs was profitable on the EMA rule.

Market and execution analysis for educational purposes only. Perpetual futures carry high risk of liquidation.

DATA & METHODOLOGY
• Market data: Binance public archive (data.binance.vision), 5-minute USD-M perpetual klines, 01 MAY 2026 – 31 OCT 2026 UTC across 93 pairs (2 pairs without six full months excluded).
• Rules tested: EMA 9/21 cross, RSI 30/70 reversal, MACD signal cross (all filtered by EMA 200), plus a random coin-flip control at the EMA entry rate.
• Execution model: signal on closed candle, entry at next candle open, 1.0× ATR stop-loss, 1.5× ATR target, 0.07% round-trip fee (0.02% maker + 0.05% taker; market-both-ways 0.10% also noted). No slippage modelled.

CHAPTERS
0:00 117,634 Trades vs. a Coin Flip
0:21 Test Setup (93 Pairs, 6 Months, 0.07% Fee)
0:34 The Four Rules Tested
1:28 Same Exits & Fee Math
2:12 Results Before Fees
3:06 One Real Trade (BTCUSDT 5m, 01 JUL 2026)
4:09 Results After Fees (Every Month & Coin)
4:54 Why 5-Minute Charts Lose to the Fee
5:51 Three Honest Limits
6:33 What Actually Changes the Math
```

---

## Pinned Comment (Click-to-Copy)

```text
Which rule or timeframe do you want us to test next on the same six months of Binance futures data?

Next episode: we test pre-planned limit orders resting on the book versus chasing candle closes on the exact same dataset — subscribe so you don't miss whether the math flips.
```
