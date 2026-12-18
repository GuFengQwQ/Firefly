<script lang="ts">
let {
	id,
	name,
	title,
	checked,
	change,
}: {
	id?: string;
	name?: string;
	title: string;
	checked: boolean;
	change: (checked: boolean) => void;
} = $props();
</script>

<!-- Only the switch owns the click target. Row titles and hints are inert. -->
<input type="checkbox" role="switch" aria-label={title} {id} {name} {checked}
	onchange={event => change(event.currentTarget.checked)} />

<style>
	input {
		flex:none;
		position:relative;
		appearance:none;
		cursor:pointer;
		padding:0;
		margin:0;
		border:0;
		border-radius:100px;
	}
	input::before {
		content:"";
		position:absolute;
		left:0;
		top:0;
		border-radius:inherit;
		transition:transform 160ms cubic-bezier(.2,.8,.1,1);
	}
	:global([data-device=desktop]) input {
		width:var(--setting-control-width,max(26%,145px));
		height:var(--height,34px);
		background:#626262;
		color:#c8c7c8;
		box-shadow:0 1px 3px #0006;
		text-align:center;
		font:.94em/var(--height,34px) "Console SC","Segoe UI",sans-serif;
	}
	:global([data-device=desktop]) input::before {
		content:"OFF";
		background:var(--pill,#eeecee);
		border-image:url("../../assets/studio-settings/bg_common_shadow_r31_p2.png") 39 46 fill / calc(var(--height,34px)*.615) calc(var(--height,34px)*.72) / calc(var(--height,34px)*.125);
		width:55%;
		height:100%;
		transform:translateX(82%);
		color:#242426;
		box-shadow:0 1px 4px #1114;
	}
	:global([data-device=desktop]) input::after { content:"ON"; display:block; width:48% }
	:global([data-device=desktop]) input:checked::before { content:"ON"; transform:none }
	:global([data-device=desktop]) input:checked::after { content:"OFF"; margin-left:52% }
	:global([data-device=mobile]) input {
		width:52px;
		height:32px;
		background:#ede3e0;
		box-shadow:inset 0 0 0 2px var(--muted);
	}
	:global([data-device=mobile]) input::before { width:16px; height:16px; margin:8px; background:var(--muted) }
	:global([data-device=mobile]) input:checked { background:var(--accent); box-shadow:none }
	:global([data-device=mobile]) input:checked::before {
		transform:translateX(20px) scale(1.45);
		background:var(--on-accent);
	}
	@media (prefers-reduced-motion:reduce) { input::before { transition:none } }
</style>
