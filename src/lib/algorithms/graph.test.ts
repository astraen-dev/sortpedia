import { describe, expect, it } from 'vitest';
import { heapGraph, treeGraph } from './graph';
import { algorithms } from './index';
import { tournamentSort } from './quick-heap-variants';
import smoothSort from './smooth-sort';
import { NumericTrace } from './trace';
import treeSort from './tree-sort';
import { cartesianTreeSort, skipListSort, splaySort, treapSort } from './tree-variants';
import type { GraphSnapshot } from './types';

function validate(graph: GraphSnapshot) {
	const ids = new Set(graph.nodes.map((node) => node.id));
	expect(ids.size).toBe(graph.nodes.length);
	for (const node of graph.nodes) {
		expect(Number.isFinite(node.x)).toBe(true);
		expect(Number.isFinite(node.y)).toBe(true);
	}
	for (const edge of graph.edges) {
		expect(ids.has(edge.from)).toBe(true);
		expect(ids.has(edge.to)).toBe(true);
	}
}

describe('node graph snapshots', () => {
	it('assigns node visuals only to structure-based algorithms', () => {
		expect(
			algorithms
				.filter((algorithm) => algorithm.visualization === 'nodes')
				.map((algorithm) => algorithm.id)
				.sort()
		).toEqual(
			[
				'cartesian-tree-sort',
				'heap-sort',
				'skip-list-sort',
				'smooth-sort',
				'splay-sort',
				'tournament-sort',
				'treap-sort',
				'tree-sort'
			].sort()
		);
	});

	it('lays out heap nodes with valid links', () => {
		const heap = heapGraph([9, 5, 7, 1], 3);
		validate(heap);
		expect(heap.nodes).toHaveLength(3);
		expect(heap.edges).toHaveLength(2);
	});

	it('records real links for tree-based algorithms', () => {
		const values = [7, 3, 10, 1, 5, 9, 12];
		for (const sort of [splaySort, treapSort, cartesianTreeSort, skipListSort, tournamentSort]) {
			const trace = new NumericTrace([...values]);
			sort(trace);
			const graphs = trace.events.flatMap((event) => (event.graph ? [event.graph] : []));
			expect(graphs.length).toBeGreaterThan(0);
			graphs.forEach(validate);
			expect(trace.array).toEqual([...values].sort((a, b) => a - b));
		}
		const array = [...values];
		const events = [...treeSort(array)];
		expect(events.some((event) => event.graph?.nodes.length === values.length)).toBe(true);
		events.flatMap((event) => (event.graph ? [event.graph] : [])).forEach(validate);
		expect(array).toEqual([...values].sort((a, b) => a - b));
	});

	it('tracks Smoothsort Leonardo forests across build and extraction', () => {
		for (let length = 1; length <= 40; length++) {
			const input = Array.from({ length }, (_, index) => (index * 17 + length * 3) % 31);
			const array = [...input];
			for (const event of smoothSort(array)) {
				if (!event.graph) continue;
				validate(event.graph);
				const indices = event.graph.nodes.map((node) => node.arrayIndex);
				expect(new Set(indices).size).toBe(indices.length);
				if (event.text.startsWith('Leonardo forest now covers')) {
					const head = Number(event.text.match(/–(\d+)/)?.[1]);
					expect(indices.length).toBe(head + 1);
				}
			}
			expect(array).toEqual([...input].sort((a, b) => a - b));
		}
	});

	it('can represent an empty tree before its first insertion', () => {
		const graph = treeGraph(null, {
			id: (node: { id: string }) => node.id,
			value: () => 0,
			left: () => null,
			right: () => null
		});
		expect(graph.nodes).toEqual([]);
		validate(graph);
	});
});
