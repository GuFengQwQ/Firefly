<script lang="ts">
// WatchPanel_PC / MiddleDecoNode, in the same 1920×1080 space as watch-camera.
// The six markers are children of a rotating arm. They also turn independently
// in their own tilted local planes, as in EndfieldHUD DesktopAmbientMotion.
let { layer }: { layer: "front" | "back" } = $props();

const dots = [
	[695.56, 430.15],
	[-727.35, 373.96],
	[-817.78, -12.97],
	[818.17, -12.97],
	[-453.1, -681.65],
	[473.06, -667.87],
];

// MiddleRing01 in its mirrored parent. [x,y,angle,first frame of reveal]
const segments = [
	[439.6, -245.6, -178.76, 29],
	[498, 26, -145.3, 34],
	[399, 277, -111.3, 39],
	[-446.4, -229.6, 57.6, 39],
	[-500.1, 49, 25, 39],
	[-414.2, 286.7, -3.87, 34],
];

function motion(length: number, min: number, max: number) {
	return {
		period: `${length / (min + (max - min) * Math.random())}s`,
		direction: Math.random() < 0.5 ? "reverse" : "normal",
	};
}

// watch_loop contains 820 samples of motion and a single frame at rest.
// Choose once on mount, keeping the phase when navigation or status changes.
const orbit = () => motion(821 / 60, 0.6, 1.25);
const wall = orbit();
const outer = orbit();
const wings = orbit();
const amber = orbit();
const inner = orbit();
const markers = orbit();
const spins = segments.map(() => motion(360, 10, 24));
</script>

<div class="orbit" aria-hidden="true">
	{#if layer === "back"}
		<div class="channel outer" style:--period={outer.period} style:--dir={outer.direction}>
			<i class="track"></i>
			{#each dots as [x, y]}
				<i class="dot" style:transform={"translate("+x+"px,"+y+"px) scaleX(-1)"}></i>
			{/each}
		</div>
		<div class="channel wings" style:--period={wings.period} style:--dir={wings.direction}>
			<i class="wing left"></i>
			<i class="wing"></i>
		</div>
		<!-- Each element draws two neighboring facets of the Equipring mesh.
		     The last one draws just facet 87. All rotate as one rigid body. -->
		<div class="channel wall" style:--period={wall.period} style:--dir={wall.direction}>
			<div class="equipring">
				{#each Array(44) as _, i}
					<div class="pair" style:--slice={(2*i)%29} style:rotate={((2*i+.5)*360/87)+"deg"}></div>
				{/each}
			</div>
		</div>
		<div class="channel frame">
			<i class="rim"></i>
		</div>
	{:else}
		<div class="channel well">
			<i class="edge"></i>
			<i class="grid-dots"></i>
		</div>
		<div class="channel inner" style:--period={inner.period} style:--dir={inner.direction}>
			<i class="blue"></i>
			<i class="scan" style:--tilt="45deg" style:--sweep=".45s" style:--slope="-.0118"></i>
			<i class="scan" style:--tilt="-45deg" style:--sweep=".666667s" style:--slope=".0255"></i>
			<i class="scan" style:--tilt="-90deg" style:--sweep=".55s" style:--slope=".04785"></i>
		</div>
		<div class="channel amber" style:--period={amber.period} style:--dir={amber.direction}>
			<i class="arc"></i>
			<i class="arc left"></i>
		</div>
		<div class="channel markers" style:--period={markers.period} style:--dir={markers.direction}>
			{#each spins as spin, i}
				<div class="arm" style:rotate={60*i+"deg"}>
					<i class="triangle" style:--speed={spin.period} style:--spin={spin.direction}></i>
				</div>
			{/each}
		</div>
		<div class="segments">
			{#each segments as [x, y, angle, frame]}
				<div class="segment" style:--delay={frame/60+"s"} style:transform={"translate("+x+"px,"+y+"px) rotate("+angle+"deg) rotateX(180deg) scale3d(.558,.558,.558)"}>
					<i class="stripe"></i>
					<i class="stripe shadow"></i>
				</div>
			{/each}
		</div>
		<div class="crosses">
			{#each [424,70,-321] as y, row}
				<div style:transform={"translateY("+y+"px)"}>
					<i class="cross" style:transform={"translate3d(-454px,-67.1px,278.8px) rotateX("+[90,70,-80][row]+"deg)"}></i>
					<i class="cross" style:transform="translate3d(473px,-72px,308px) rotateX(-80deg)"></i>
					<i class="cross far" style:transform="translate3d(-454px,4.9px,-129.2px) rotateX(-80deg)"></i>
					<i class="cross far" style:transform="translate3d(473px,0,-100px) rotateX(-80deg)"></i>
				</div>
			{/each}
		</div>
	{/if}
</div>

<style>
.orbit,
.orbit div,
.orbit i {
	position: absolute;
	pointer-events: none;
	transform-style: preserve-3d;
}
.orbit {
	top: 50%;
	left: 50%;
}
.orbit i {
	width: var(--w);
	height: var(--h, var(--w));
	left: calc(var(--w) / -2);
	top: calc(var(--h, var(--w)) / -2);
	background-size: 100% 100%;
	background-repeat: no-repeat;
}

/* Each opening track drives scale and rotation independently. The cubic
   controls come from the weighted scale keys of watch_in01. */
.channel {
	--curve: cubic-bezier(.333333, 0, 0, 1);
	--ease: linear(0,.006,.023,.054,.101,.17,.269,.41,.625,1);
	animation:
		deploy var(--duration) var(--curve) var(--delay, 0s) both,
		turn-in .75s var(--ease) both,
		orbit var(--period, 1s) linear .75s infinite var(--dir, normal),
		depth .75s linear(0 33.33%, -.01 40%, .015 46.67%, .064 53.33%, .158 57.78%, .28 60%, .64 62.22%, .85 64.44%, .914 66.67%, .988 73.33%, 1.017 86.67%, 1);
}
@keyframes deploy {
	from { scale: var(--start, 0) }
	to { scale: 1 }
}
/* Keep the projected y-coordinate of the source z-plane while lifting
   decals over the map. The samples follow tan(pitch) during watch_in01. */
@keyframes depth {
	from { translate: var(--entry, none) }
}
@keyframes turn-in {
	from { rotate: var(--angle, 0deg) }
	to { rotate: 0deg }
}
@keyframes orbit {
	0%, 99.8782%, 100% { transform: rotate(0deg) }
	49.9391% { transform: rotate(var(--excursion, -15deg)) }
}
@keyframes spin {
	to { transform: rotate(1turn) }
}
@keyframes blink {
	0%, 66.667% { opacity: 0 }
	33.333%, 100% { opacity: 1 }
}
.outer {
	--delay: .283333s;
	--duration: .416667s;
	--curve: cubic-bezier(.26524,0,.26738,1);
	--angle: 8deg;
}
.track {
	--w: 1638.4px;
	background-image: url("../../assets/studio-orbit/ui_out_ring.png");
	transform: scaleX(-1);
	opacity: .6;
	border-radius: 50%;
	box-shadow: inset 0 0 0 1.1px #ffffff73;
	animation: track-fade .75s;
}
@keyframes track-fade {
	from { opacity: .9 }
}
.dot {
	--w: 14.97px;
	background-image: url("../../assets/studio-orbit/ui_out2_ring.png");
	opacity: .85;
}
.wings {
	--delay: .2s;
	--duration: .55s;
	--start: .5;
	--angle: 10deg;
	--ease: linear(0,.009,.027,.055,.098,.157,.241,.361,.547,1);
	translate: 0 95px -100px;
	--entry: 0 95px -100px;
}
.wing {
	--w: 348px;
	--h: 930px;
	transform: translateX(808px);
	opacity: .41;
	background-image: url("../../assets/studio-orbit/ui_main_menu_bg.png");
	animation: wing-fade .416667s cubic-bezier(.333333,0,.666667,1) .2s backwards;
}
.wing.left {
	transform: translateX(-807px) scaleX(-1);
}
@keyframes wing-fade {
	from { opacity: 0 }
}
.wall {
	--angle: -5deg;
	--ease: linear(0,.009,.031,.068,.122,.198,.303,.447,.656,1);
	--delay: .133333s;
	--duration: .566667s;
	--excursion: 25deg;
	--entry: 7px -51px -122px;
	translate: var(--entry);
}
.equipring {
	transform: rotate(37.6deg) translate(.327px,.966px);
}
/* RingFoMesh radius 508.111px. The 948×140 side texture wraps three
   times, so one face occupies 1/29 of the strip. */
.pair::before,
.pair:not(:last-child)::after {
	content: "";
	position: absolute;
	width: 36.688px;
	height: 114.975px;
	left: -18.344px;
	top: -57.4875px;
	transform: translateY(507.78px) rotateX(-90deg) scaleX(-1);
	background: url("../../assets/studio-orbit/ui_main_menu_loop_bg01.png") 0 0 / 2900% 100% repeat-x;
	background-position-x: calc(var(--slice) * 100% / 28);
	opacity: .48;
}
.pair:not(:last-child)::after {
	rotate: calc(360deg / 87);
	background-position-x: calc((var(--slice) + 1) * 100% / 28);
}
.frame {
	--angle: 35deg;
	--duration: .666667s;
	--curve: cubic-bezier(1,0,.33243,1);
	--ease: linear(0,.004,.019,.048,.097,.177,.314,.593,.94,1);
	animation-name: deploy, turn-in;
}
.rim {
	--w: 1311.74px;
	opacity: .4;
	background-image: url("../../assets/studio-orbit/ui_main_loop_bg.png");
	animation: rim-pulse .616667s;
}
@keyframes rim-pulse {
	from { opacity: 1 }
	89.189%, 94.595%, 100% { opacity: .4 }
	91.892%, 97.297% { opacity: 0 }
}

.well {
	--duration: .55s;
	translate: 0 2px 2px;
	--entry: 0 118px 2px;
	animation-name: deploy, none, none, depth;
}
.edge {
	--w: 1002px;
	border-radius: 50%;
	box-sizing: border-box;
	border: 2px solid #ffd54296;
}
/* Place translucent graphics on top of the terrain disk in CSS depth
   order, correcting their y-origin for the oblique camera projection. */
.grid-dots {
	--w: 887.7px;
	background-image: url("../../assets/studio-orbit/deco_04.png");
	transform: translate3d(0, -1px, 1px) rotate(-3.1deg);
	opacity: var(--grid-opacity, .2);
}
.inner {
	--duration: .75s;
	--curve: cubic-bezier(.66315,-.001,0,1);
	--angle: -80deg;
	--ease: linear(0,.032,.171,.608,.95,.956,.967,.98,.994,1);
	translate: 0 90px 4px;
	--entry: 0 460px 4px;
}
.blue {
	--w: 618px;
	background: #72e3ff;
	mask: url("../../assets/studio-orbit/ui_mid_ring.png") center / contain;
	opacity: .145;
	animation: blue-fade .416667s cubic-bezier(.333333,0,.666667,1) .166667s backwards;
}
@keyframes blue-fade {
	from { opacity: .53 }
}
.scan {
	--w: 2px;
	--h: 10000px;
	translate: 0 -130px -104px;
	rotate: var(--tilt);
	opacity: 0;
	background-color: #ffffff55;
	animation:
		sweep var(--sweep) cubic-bezier(1,var(--slope),.666667,1),
		flash .083333s linear var(--sweep) backwards;
}
@keyframes sweep {
	from { scale: 1 0 }
	to { scale: 1 1 }
}
@keyframes flash {
	0%, 40%, 80% { opacity: 1 }
	20%, 60%, 100% { opacity: 0 }
}
.amber {
	--delay: .133333s;
	--duration: .566667s;
	--angle: 60deg;
	--ease: linear(0,.004,.018,.042,.082,.141,.228,.36,.59,1);
	translate: 0 28px 14px;
	--entry: 0 28px 14px;
}
.arc {
	--w: 872.45px;
	background-color: #fada27;
	mask: url("../../assets/studio-orbit/ui_out1_ring.png") center / contain;
	clip-path: polygon(50% 50%, 0 50%, 0 13.673%);
	opacity: .41;
	transform: rotate(-158.23deg) scaleY(-1);
}
.arc.left {
	transform: rotate(15.9deg) scaleY(-1);
}
.markers {
	--delay: .283333s;
	--duration: .266667s;
	--angle: 8deg;
	--ease: linear(0,.011,.031,.063,.111,.178,.275,.418,.648,1);
	translate: 0 45px 44px;
	--entry: 0 175px 44px;
}
.arm {
	transform: scale3d(.9753,.9753,.9753) translate(-49.152px,-510.618px)
		rotate3d(-.664982,.066315,-.048983,84.14545deg)
		scale3d(.688219,.803966,.803966);
}
.triangle {
	--w: 100px;
	--h: 86px;
	background-image: url("../../assets/studio-orbit/ui_triangle_fx.png");
	opacity: .88;
	animation: spin var(--speed) linear .75s infinite var(--spin);
}
.segments {
	transform: translate3d(0,15px,50px) rotateY(180deg) scale3d(.925,.925,.925);
}
.stripe {
	--w: 253px;
	--h: 413px;
	background-color: #e0e0e0;
	mask: url("../../assets/studio-orbit/deco_inring01_1.png") center / contain;
	animation: blink .1s linear var(--delay) backwards;
}
.stripe.shadow {
	transform: translateZ(-15.41px);
	background-color: #e0e0e04c;
}
.crosses {
	transform: translateY(85px) rotateX(5deg);
	animation: deploy .583333s cubic-bezier(1,0,.666667,1) backwards;
}
.cross {
	--w: 26px;
	background-image: url("../../assets/studio-orbit/ui_plus_fx.png");
}
.cross.far { opacity: .5 }

@media (prefers-reduced-motion: reduce) {
	.orbit div, .orbit i { animation: none }
}
</style>
