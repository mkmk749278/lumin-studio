import {scaleLinear} from 'd3-scale';
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {TerminalBackdrop} from '../../components/TerminalBackdrop';
import {alpha, colors, fonts} from '../../theme/tokens';
import {S, T} from './data';

/**
 * YouTube Test & Compare thumbnails for ep01 (1280 x 720).
 * Package lock (episodes/ep01/brief.md): Main = "1 IN 93", Challenger = "117,000 TRADES".
 * Designed for 160 px mobile feed legibility: 2-3 bold words, high contrast, zero clutter.
 */

const base = (s: string) => s.replace(/USDT$/, '');

export const Ep01ThumbMain: React.FC = () => {
	const vals = S.per_symbol_net_007['5m|ema_cross'];
	const syms = S.provenance.symbols;
	const winner = syms.find((s) => (vals[s] ?? 0) > 0) ?? syms[0];
	// Place the single winning pair prominently in the top-right quadrant so mobile viewers see 1 green vs 92 red.
	const ordered = [...syms.filter((s) => s !== winner).slice(0, 21), winner, ...syms.filter((s) => s !== winner).slice(21)];

	return (
		<AbsoluteFill style={{background: colors.canvas}}>
			<TerminalBackdrop>
				{/* Right-side 93-pair heatmap backdrop */}
				<div
					style={{
						position: 'absolute',
						right: 44,
						top: 48,
						bottom: 48,
						width: 670,
						display: 'grid',
						gridTemplateColumns: 'repeat(8, 1fr)',
						gap: 8,
						opacity: 0.92,
					}}
				>
					{ordered.slice(0, 96).map((s) => {
						const win = s === winner;
						const col = win ? colors.bull : colors.bear;
						return (
							<div
								key={s}
								style={{
									borderRadius: 6,
									display: 'flex',
									alignItems: 'center',
									justifyContent: 'center',
									border: win ? `3px solid ${colors.bull}` : `1px solid ${alpha(col, 0.38)}`,
									background: win ? alpha(colors.bull, 0.34) : alpha(col, 0.14),
									boxShadow: win ? `0 0 28px ${alpha(colors.bull, 0.65)}` : undefined,
									color: win ? colors.text : alpha(colors.muted, 0.85),
									fontFamily: fonts.mono,
									fontSize: win ? 18 : 13,
									fontWeight: 700,
								}}
							>
								{base(s)}
							</div>
						);
					})}
				</div>

				{/* Left dark scrim so the headline reads effortlessly at mobile feed size */}
				<AbsoluteFill
					style={{
						background: `linear-gradient(90deg, ${colors.canvas} 0%, ${alpha(colors.canvas, 0.96)} 46%, ${alpha(colors.canvas, 0.25)} 78%, transparent 100%)`,
					}}
				/>

				{/* Focal headline */}
				<div style={{position: 'absolute', left: 56, top: 88, width: 620}}>
					<div
						style={{
							display: 'inline-block',
							padding: '8px 16px',
							borderRadius: 8,
							background: alpha(colors.bear, 0.16),
							border: `1.5px solid ${alpha(colors.bear, 0.7)}`,
							color: colors.bear,
							fontFamily: fonts.mono,
							fontSize: 24,
							fontWeight: 700,
							letterSpacing: 3,
						}}
					>
						AFTER FEES · 93 COINS
					</div>
					<div
						style={{
							marginTop: 28,
							fontFamily: fonts.sans,
							fontWeight: 700,
							fontSize: 176,
							lineHeight: 0.94,
							letterSpacing: -3,
							color: colors.text,
							fontVariantNumeric: 'tabular-nums',
						}}
					>
						<span style={{color: colors.bull}}>1</span> IN
						<br />
						<span style={{color: colors.bear}}>93</span>
					</div>
					<div
						style={{
							marginTop: 32,
							fontFamily: fonts.mono,
							fontSize: 32,
							fontWeight: 700,
							letterSpacing: 2,
							color: colors.telemetry,
						}}
					>
						5M SCALPING · REAL DATA
					</div>
				</div>
			</TerminalBackdrop>
		</AbsoluteFill>
	);
};

export const Ep01ThumbChallenger: React.FC = () => {
	const eq = S.equity_5m_ema_net_007;
	const W = 740;
	const H = 560;
	const x = scaleLinear().domain([eq[0][0], eq[eq.length - 1][0]]).range([0, W]);
	const y = scaleLinear().domain([Math.min(...eq.map((p) => p[1])), 0]).range([H, 30]);
	const d = eq.map((p, i) => `${i ? 'L' : 'M'}${x(p[0]).toFixed(1)},${y(p[1]).toFixed(1)}`).join('');
	const last = eq[eq.length - 1];
	const areaD = `M${x(eq[0][0]).toFixed(1)},${y(0).toFixed(1)} ${d.replace(/^M/, 'L')} L${x(last[0]).toFixed(1)},${y(0).toFixed(1)} Z`;

	const candles = T.candles.slice(18, 56);
	const lo = Math.min(...candles.map((c) => c.low));
	const hi = Math.max(...candles.map((c) => c.high));
	const cy = scaleLinear().domain([lo, hi]).range([410, 80]);
	const slot = 700 / candles.length;

	return (
		<AbsoluteFill style={{background: colors.canvas}}>
			<TerminalBackdrop>
				{/* Background BTCUSDT 5m candles */}
				<svg width={760} height={500} style={{position: 'absolute', right: 32, top: 40, opacity: 0.24}}>
					{candles.map((c, i) => {
						const col = c.close >= c.open ? colors.bull : colors.bear;
						const cx = 30 + (i + 0.5) * slot;
						const top = cy(Math.max(c.open, c.close));
						const bot = cy(Math.min(c.open, c.close));
						return (
							<g key={c.timestamp}>
								<line x1={cx} x2={cx} y1={cy(c.high)} y2={cy(c.low)} stroke={col} strokeWidth={2.5} />
								<rect x={cx - slot * 0.34} y={top} width={slot * 0.68} height={Math.max(3, bot - top)} fill={col} rx={2} />
							</g>
						);
					})}
				</svg>

				{/* Stacked equity drawdown curve */}
				<svg width={W} height={H} style={{position: 'absolute', right: 44, top: 96, overflow: 'visible'}}>
					<defs>
						<linearGradient id="thumb-eq" x1="0" y1="0" x2="0" y2="1">
							<stop offset="0%" stopColor={colors.bear} stopOpacity={0.36} />
							<stop offset="100%" stopColor={colors.bear} stopOpacity={0} />
						</linearGradient>
					</defs>
					<line x1={0} x2={W} y1={y(0)} y2={y(0)} stroke={colors.hairline} strokeWidth={3} />
					<path d={areaD} fill="url(#thumb-eq)" />
					<path d={d} fill="none" stroke={colors.bear} strokeWidth={9} />
					<circle cx={x(last[0])} cy={y(last[1])} r={14} fill={colors.bear} />
				</svg>

				{/* Left scrim for contrast */}
				<AbsoluteFill
					style={{
						background: `linear-gradient(90deg, ${colors.canvas} 0%, ${alpha(colors.canvas, 0.96)} 48%, ${alpha(colors.canvas, 0.22)} 82%, transparent 100%)`,
					}}
				/>

				{/* Focal headline */}
				<div style={{position: 'absolute', left: 56, top: 94, width: 700}}>
					<div
						style={{
							display: 'inline-block',
							padding: '8px 16px',
							borderRadius: 8,
							background: alpha(colors.warning, 0.16),
							border: `1.5px solid ${alpha(colors.warning, 0.7)}`,
							color: colors.warning,
							fontFamily: fonts.mono,
							fontSize: 24,
							fontWeight: 700,
							letterSpacing: 3,
						}}
					>
						EMA · RSI · MACD vs COIN FLIP
					</div>
					<div
						style={{
							marginTop: 26,
							fontFamily: fonts.sans,
							fontWeight: 700,
							fontSize: 136,
							lineHeight: 0.96,
							letterSpacing: -3,
							color: colors.text,
							fontVariantNumeric: 'tabular-nums',
						}}
					>
						<span style={{color: colors.telemetry}}>117,000</span>
						<br />
						TRADES
					</div>
					<div
						style={{
							marginTop: 32,
							fontFamily: fonts.mono,
							fontSize: 32,
							fontWeight: 700,
							letterSpacing: 2,
							color: colors.bear,
						}}
					>
						−87.4× POSITION SIZE AFTER FEES
					</div>
				</div>
			</TerminalBackdrop>
		</AbsoluteFill>
	);
};
