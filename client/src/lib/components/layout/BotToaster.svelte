<script lang="ts">
	import { Toast, createToaster } from "@skeletonlabs/skeleton-svelte";
    import BotOff from '@lucide/svelte/icons/bot-off';

	const toaster = createToaster();
</script>

<button type="button" 
    class="btn-icon"
    onclick={() =>
		toaster.info({
			title: "No Agents",
			description: "No LLM-agents have been involved in the development of this application.",
		})}>
    <BotOff class="size-6" />
</button>

<Toast.Group {toaster}>
	{#snippet children(toast)}
		<Toast {toast}>
			<Toast.Message>
				<Toast.Title>{toast.title}</Toast.Title>
				<Toast.Description>{toast.description}</Toast.Description>
			</Toast.Message>
			<Toast.CloseTrigger />
		</Toast>
	{/snippet}
</Toast.Group>