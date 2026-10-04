import { expect, it } from 'vitest';
import { VisualizerEngine } from './visualizer.svelte';

it('replays graph snapshots and focus when stepping backward', () => {
	const engine = new VisualizerEngine(0);
	engine.setArray([3, 1]);
	const graph = {
		kind: 'tree' as const,
		nodes: [{ id: 'root', value: 3, x: 50, y: 50 }],
		edges: [],
		width: 360,
		height: 190
	};
	engine.trace = [
		{ type: 'structure', text: 'Insert root', graph, graphFocus: ['root'] },
		{ type: 'write', text: 'Write output', writes: { 0: 1 }, graphFocus: [] }
	];
	engine.stepForward();
	expect(engine.activeGraph).toEqual(graph);
	expect(engine.graphFocus).toEqual(['root']);
	engine.stepForward();
	expect(engine.array[0].value).toBe(1);
	expect(engine.graphFocus).toEqual([]);
	engine.stepBack();
	expect(engine.array[0].value).toBe(3);
	expect(engine.activeGraph).toEqual(graph);
	expect(engine.graphFocus).toEqual(['root']);
	engine.resetPlayback();
	expect(engine.activeGraph).toBeNull();
	expect(engine.graphFocus).toEqual([]);
});
