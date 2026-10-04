<script lang="ts">
import { getAlgorithm } from '$lib/algorithms';
import { heapGraph } from '$lib/algorithms/graph';
import type { GraphSnapshot } from '$lib/algorithms/types';
import type { VisualizerEngine } from '$lib/stores/visualizer.svelte';
import NodeGraphDisplay from './NodeGraphDisplay.svelte';

interface Props {
	engine: VisualizerEngine;
	algorithmId: string;
}

let { engine, algorithmId }: Props = $props();
let usesNodes = $derived(getAlgorithm(algorithmId)?.visualization === 'nodes');

let graph = $derived.by((): GraphSnapshot => {
	const values = engine.array.map((item) => item.value);
	if (algorithmId === 'heap-sort') {
		return heapGraph(values, values.length - engine.sortedIndices.size);
	}
	if (engine.activeGraph) return engine.activeGraph;
	const kind =
		algorithmId === 'smooth-sort'
			? 'forest'
			: algorithmId === 'skip-list-sort'
				? 'skip-list'
				: algorithmId === 'tournament-sort'
					? 'tournament'
					: 'tree';
	return { kind, nodes: [], edges: [], width: 360, height: 190 };
});
</script>

<div class="relative h-full w-full overflow-hidden">
	{#if usesNodes}
		{#key algorithmId}
			<NodeGraphDisplay {engine} {graph} />
		{/key}
	{:else}
		<div class="relative flex h-full w-full flex-col overflow-hidden" data-visualization="bars">
			{#if engine.array.length === 0}
				<div class="flex h-full items-center justify-center text-center">
					<p class="text-surface-800 text-sm font-medium">No Data</p>
				</div>
			{/if}
			<div class="flex h-full w-full items-end gap-px md:gap-0.5">
				{#each engine.array as item, i (item.id)}
					<div
						class="w-full rounded-t-sm transition-colors duration-75 {engine.getBarColor(i)}"
						style="height: {item.value}%"
					></div>
					{/each}
			</div>
		</div>
	{/if}
</div>
