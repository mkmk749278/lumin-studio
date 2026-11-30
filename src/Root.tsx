import React from 'react';
import {Composition} from 'remotion';
import {FuturesLabLong, longDuration} from './compositions/FuturesLabLong';
import {DEMO_FRAMES, LuminDemo} from './compositions/LuminDemo';
import {shortDuration, TradeAutopsyShort} from './compositions/TradeAutopsyShort';
import {BrandBanner} from './brand/BrandBanner';
import {BrandLogo} from './brand/BrandLogo';
import {EP01_DURATION, Ep01} from './episodes/ep01/Ep01';
import {Ep01ThumbChallenger, Ep01ThumbMain} from './episodes/ep01/Thumbnails';
import {loadStudioFonts} from './lib/fonts';
import {FPS} from './theme/tokens';

loadStudioFonts();

export const Root: React.FC = () => (
	<>
		{/* 4K 16:9 long-form master. Review cuts: --scale=0.5 (1080p) or 1/3 (720p). */}
		<Composition id="FuturesLabLong" component={FuturesLabLong} width={3840} height={2160} fps={FPS} durationInFrames={longDuration()} />
		{/* 9:16 Shorts */}
		<Composition id="TradeAutopsyShort" component={TradeAutopsyShort} width={1080} height={1920} fps={FPS} durationInFrames={shortDuration()} />
		{/* 5 s engine check at 1080p — the Modal smoke-test target */}
		<Composition id="LuminDemo" component={LuminDemo} width={1920} height={1080} fps={FPS} durationInFrames={DEMO_FRAMES} />
		{/* Episodes: 4K master; review cuts at --scale=1/3 (720p). Audio is muxed at the stitch, never rendered here. */}
		<Composition id="Ep01" component={Ep01} width={3840} height={2160} fps={FPS} durationInFrames={EP01_DURATION} defaultProps={{withAudio: false}} />
		{/* Channel art (stills): YouTube profile picture and banner */}
		<Composition id="BrandLogo" component={BrandLogo} width={800} height={800} fps={FPS} durationInFrames={1} />
		<Composition id="BrandBanner" component={BrandBanner} width={2560} height={1440} fps={FPS} durationInFrames={1} />
		{/* ep01 thumbnails (stills): YouTube Test & Compare */}
		<Composition id="Ep01ThumbMain" component={Ep01ThumbMain} width={1280} height={720} fps={FPS} durationInFrames={1} />
		<Composition id="Ep01ThumbChallenger" component={Ep01ThumbChallenger} width={1280} height={720} fps={FPS} durationInFrames={1} />
	</>
);
