<script lang="ts">
import type { GraphSnapshot } from '$lib/algorithms/types';
import type { VisualizerEngine } from '$lib/stores/visualizer.svelte';

let { engine, graph }: { engine: VisualizerEngine; graph: GraphSnapshot } = $props();

let positions = $derived(new Map(graph.nodes.map((node) => [node.id, node])));
let focus = $derived(new Set(engine.graphFocus));
</script>

<div class="flex h-full min-h-0 w-full flex-col gap-2" data-visualization="nodes">
	<div class="flex shrink-0 flex-wrap items-center justify-between gap-2 text-xs text-surface-800">
		<span class="font-semibold capitalize">{graph.kind === 'forest' ? 'Leonardo heap forest' : graph.kind.replace('-', ' ')}</span>
		<span><span class="text-orange-600">●</span> Active <span class="ml-2 text-green-600">●</span> Sorted</span>
	</div>
	<div class="min-h-0 flex-1 overflow-hidden rounded-md bg-white/60">
		{#if graph.nodes.length === 0}
			<div class="flex h-full min-h-24 items-center justify-center px-4 text-center text-sm text-surface-800">
				{engine.sortedIndices.size > 0 ? 'Structure exhausted. Sorted output below.' : 'Nodes appear as the algorithm builds its structure.'}
			</div>
		{:else}
			<svg
				viewBox={`0 0 ${graph.width} ${graph.height}`}
				preserveAspectRatio="xMidYMid meet"
				role="img"
				aria-label={`${graph.kind} visualization with ${graph.nodes.length} nodes`}
				class="block h-full w-full"
			>
				{#each graph.edges as edge, index (`${edge.from}-${edge.to}-${index}`)}
					{@const from = positions.get(edge.from)}
					{@const to = positions.get(edge.to)}
					{#if from && to}
						<line x1={from.x} y1={from.y} x2={to.x} y2={to.y} stroke="#94a3b8" stroke-width="2" />
						{#if edge.label}
							<text x={(from.x + to.x) / 2} y={(from.y + to.y) / 2 - 5} text-anchor="middle" font-size="11" fill="#475569">{edge.label}</text>
						{/if}
					{/if}
				{/each}
				{#each graph.nodes as node (node.id)}
					{@const isActive = focus.has(node.id) || (node.arrayIndex !== undefined && !!engine.activeHighlights[node.arrayIndex])}
					{@const isSorted = node.arrayIndex !== undefined && engine.sortedIndices.has(node.arrayIndex)}
					{@const value = node.arrayIndex !== undefined ? engine.array[node.arrayIndex]?.value ?? node.value : node.value}
					<g transform={`translate(${node.x}, ${node.y})`}>
						<circle
							r="24"
							fill={isActive ? '#f97316' : isSorted ? '#22c55e' : '#ffffff'}
							stroke={isActive ? '#c2410c' : isSorted ? '#15803d' : '#64748b'}
							stroke-width={isActive ? 3 : 2}
						/>
						<text text-anchor="middle" dominant-baseline="central" font-size="13" font-weight="700" fill={isActive || isSorted ? '#ffffff' : '#0f172a'}>
							{node.value === -Infinity ? 'H' : value}
						</text>
						{#if node.label}
							<text y="39" text-anchor="middle" font-size="11" fill="#475569">{node.label}</text>
						{/if}
					</g>
				{/each}
			</svg>
		{/if}
	</div>
	{#if engine.sortedIndices.size > 0}
		<div class="shrink-0 rounded-md border border-green-200 bg-green-50 px-2 py-1.5">
			<p class="mb-1 text-xs font-semibold text-green-800">Sorted output</p>
			<div class="flex max-h-16 flex-wrap gap-1 overflow-auto">
				{#each engine.array as item, index (item.id)}
					{#if engine.sortedIndices.has(index)}
						<span class="rounded bg-white px-1.5 py-0.5 font-mono text-xs text-green-900">{item.value}</span>
					{/if}
				{/each}
			</div>
		</div>
	{/if}
</div>
