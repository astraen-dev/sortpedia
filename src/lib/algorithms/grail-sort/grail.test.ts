import { readFileSync } from 'node:fs';
import { describe, expect, it, vi } from 'vitest';
import grailSort, { grailSortRaw } from './index';

const binary = readFileSync('src/lib/algorithms/grail-sort/grail.wasm');
vi.stubGlobal('fetch', async () => new Response(binary));

describe('GrailSort Wasm adapter', () => {
	it('supports the untraced benchmark path', async () => {
		expect(await grailSortRaw([9, 1, 9, -4])).toEqual([-4, 1, 9, 9]);
	});
	it('sorts and replays comparisons and writes across 0–200 elements', async () => {
		let seed = 0x12345678;
		for (let length = 0; length <= 200; length++) {
			for (let trial = 0; trial < 5; trial++) {
				const input = Array.from({ length }, () => {
					seed ^= seed << 13;
					seed ^= seed >>> 17;
					seed ^= seed << 5;
					return ((seed >>> 0) % 101) - 50;
				});
				const working = [...input];
				const replay = [...input];
				const events = [];
				for await (const event of grailSort(working)) {
					events.push(event);
					for (const [index, value] of Object.entries(event.writes ?? {})) {
						replay[Number(index)] = value;
					}
				}
				const expected = [...input].sort((a, b) => a - b);
				expect(working).toEqual(expected);
				expect(replay).toEqual(expected);
				expect(events.at(-1)?.type).toBe('sorted');
			}
		}
	}, 15_000);
});
