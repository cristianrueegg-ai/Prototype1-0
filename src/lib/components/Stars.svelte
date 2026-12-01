<script lang="ts">
	// Read-only star display: ★★★★☆
	let { value }: { value: number } = $props();
</script>

<span class="stars" role="img" aria-label="{value} von 5 Sternen">
	{'★'.repeat(value)}{'☆'.repeat(5 - value)}
</span>

<style>
	.stars {
		letter-spacing: 1px;
		white-space: nowrap;
	}
</style>
