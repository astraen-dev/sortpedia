import { describe, expect, it } from 'vitest';
import { algorithms, benchmarkAlgorithms } from './index';
import type { SortEvent } from './types';

const numericIds = [
	'randomized-shell-sort',
	'library-sort',
	'bottom-up-merge-sort',
	'natural-merge-sort',
	'in-place-merge-sort',
	'grail-sort',
	'parallel-merge-sort',
	'randomized-quick-sort',
	'3-way-quick-sort',
	'dual-pivot-quick-sort',
	'tournament-sort',
	'bucket-sort',
	'distributed-bucket-sort',
	'flash-sort',
	'spread-sort',
	'pigeonhole-sort',
	'splay-sort',
	'treap-sort',
	'cartesian-tree-sort',
	'skip-list-sort',
	'bitonic-sort',
	'batcher-odd-even-merge-sort',
	'sample-sort'
] as const;

const stringIds = ['trie-sort', 'burst-sort', 'sa-is'] as const;
const fourFactIds = new Set([
	'bucket-sort',
	'distributed-bucket-sort',
	'flash-sort',
	'spread-sort',
	'pigeonhole-sort'
]);
const modules = import.meta.glob<{
	default: (array: number[]) => Generator<SortEvent> | AsyncGenerator<SortEvent>;
}>('./*/index.ts', { eager: true });
const perfModules = import.meta.glob<{
	default: (array: number[]) => number[] | Promise<number[]>;
}>('./*/perf.ts', {
	eager: true
});

describe('new family site integration', () => {
	it('registers every planned entry with content and a matching logic module', () => {
		for (const id of [...numericIds, ...stringIds]) {
			const info = algorithms.find((algorithm) => algorithm.id === id);
			expect(info, `${id} metadata`).toBeDefined();
			expect(info?.details.steps.length, `${id} steps`).toBeGreaterThan(0);
			expect(info?.details.funFacts?.length, `${id} trivia`).toBe(fourFactIds.has(id) ? 4 : 3);
			expect(info?.details.javascript.length, `${id} source`).toBeGreaterThan(0);
			expect(modules[`./${id}/index.ts`], `${id} generator`).toBeDefined();
		}
		for (const id of stringIds) {
			expect(algorithms.find((algorithm) => algorithm.id === id)?.mode).not.toBe('numbers');
		}
	});

	it('numeric generators sort and emit a replayable trace', () => {
		const input = [8, -3, 4, 8, 0, -3, 11, 2];
		const expected = [...input].sort((a, b) => a - b);
		for (const id of numericIds.filter((value) => value !== 'grail-sort')) {
			const array = [...input];
			const replay = [...input];
			const generator = modules[`./${id}/index.ts`].default(array) as Generator<SortEvent>;
			for (const event of generator) {
				for (const [index, value] of Object.entries(event.writes ?? {})) {
					replay[Number(index)] = value;
				}
			}
			expect(array, `${id} result`).toEqual(expected);
			expect(replay, `${id} visual replay`).toEqual(expected);
		}
	});

	it('all new benchmark entries use pure sort wrappers that return sorted arrays', async () => {
		for (const id of numericIds) {
			const perf = perfModules[`./${id}/perf.ts`];
			expect(perf, `${id} benchmark implementation`).toBeDefined();
			expect(
				benchmarkAlgorithms.some((algorithm) => algorithm.id === id),
				id
			).toBe(true);
			if (id === 'grail-sort') continue; // Wasm benchmark path is exercised in grail.test.ts.
			const input = [7, 2, 7, 1, 0, 5];
			expect(await perf.default(input)).toEqual([0, 1, 2, 5, 7, 7]);
		}
	});
});
