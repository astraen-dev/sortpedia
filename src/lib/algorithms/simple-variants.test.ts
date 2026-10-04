import { describe, expect, it } from 'vitest';
import { librarySort, randomizedShellSort } from './simple-variants';
import { NumericTrace } from './trace';

describe.each([
	['randomized shellsort', randomizedShellSort],
	['library sort', librarySort]
] as const)('%s', (_name, sort) => {
	it('sorts and replays varied integer arrays', () => {
		let seed = 0x31415926;
		for (let length = 0; length < 75; length++) {
			for (let trial = 0; trial < 5; trial++) {
				const input = Array.from({ length }, () => {
					seed = (Math.imul(seed, 1664525) + 1013904223) | 0;
					return ((seed >>> 0) % 31) - 15;
				});
				const expected = [...input].sort((a, b) => a - b);
				const trace = new NumericTrace([...input]);
				sort(trace);
				expect(trace.array).toEqual(expected);
				const replay = [...input];
				for (const event of trace.events) {
					for (const [index, value] of Object.entries(event.writes ?? {})) {
						replay[Number(index)] = value;
					}
				}
				expect(replay).toEqual(expected);
			}
		}
	});
});
