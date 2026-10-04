<script lang="ts">
import { page } from '$app/state';
import StringVisualizer from '$lib/components/visualizer/StringVisualizer.svelte';

const choices = [
	{ id: 'trie-sort', name: 'Triesort' },
	{ id: 'burst-sort', name: 'Burstsort' },
	{ id: 'sa-is', name: 'Suffix Array Induced Sorting (SA-IS)' }
];
const requested = page.url.searchParams.get('algo');
let selected = $state(
	choices.some((choice) => choice.id === requested) ? (requested as string) : 'trie-sort'
);
</script>

<svelte:head>
	<title>String Sorting and Suffix Arrays - SortPedia</title>
	<meta name="description" content="Visualize trie sorting, burstsort, and suffix array induced sorting on text." />
</svelte:head>

<div class="mx-auto flex max-w-5xl flex-col gap-6 pb-12">
	<div>
		<h1 class="text-3xl font-bold text-surface-900">String Sorting Lab</h1>
		<p class="mt-2 text-surface-800">Sort words by Unicode code point or build a suffix array from one text.</p>
	</div>
	<label class="flex max-w-md flex-col gap-2 text-sm font-semibold" for="string-algorithm">
		Algorithm
		<select id="string-algorithm" class="rounded-md border border-surface-200 bg-white p-2" bind:value={selected}>
			{#each choices as choice}
				<option value={choice.id}>{choice.name}</option>
			{/each}
		</select>
	</label>
	<StringVisualizer algorithm={selected} />
</div>
