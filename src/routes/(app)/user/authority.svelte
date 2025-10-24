<script lang="ts">
	import { page } from '$app/state';
	import type { Snippet } from 'svelte';

	interface Props {
		children: Snippet;
		denied?: Snippet;
		permissions: UserPermission[];
	}

	let { children, denied, permissions }: Props = $props();
	let user = $derived(page.data.user);
</script>

{#if user && (permissions.some((r) => user.permissions.includes(r)) || user.su)}
	{@render children()}
{:else}
	{@render denied?.()}
{/if}
