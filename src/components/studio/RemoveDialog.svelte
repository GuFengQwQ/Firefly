<script lang="ts">
import { Trash2 } from "lucide-svelte";
import { tick } from "svelte";

let dialog: HTMLDialogElement;
let prompt = $state("");
let action: () => void;

export async function confirmRemoval(message: string, onconfirm: () => void) {
	prompt = message;
	action = onconfirm;
	await tick();
	dialog.showModal();
}
</script>

<dialog bind:this={dialog} class="social-dialog" aria-labelledby="remove-title">
	<div class="stack">
		<h2 id="remove-title">{prompt}</h2>
		<span class="muted">删除后无法恢复。</span>
		<div class="social-actions">
			<button type="button" class="btn" onclick={() => dialog.close()}>取消</button>
			<button type="button" class="btn danger" onclick={() => { dialog.close(); action(); }}>
				<Trash2 size={16} />确认删除
			</button>
		</div>
	</div>
</dialog>

<style>
	dialog.social-dialog { max-width: 26rem; }
</style>
