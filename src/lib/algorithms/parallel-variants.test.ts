import { describe, expect, it } from 'vitest';
import { batcherOddEvenMergeSort, bitonicSort, sampleSort } from './parallel-variants';
import { NumericTrace } from './trace';

describe.each([
	['bitonic sort', bitonicSort],
	['Batcher odd-even merge sort', batcherOddEvenMergeSort],
	['sample sort', sampleSort]
] as const)('%s', (_name, sort) => {
	it('sorts arbitrary lengths and replays the displayed changes', () => {
		let seed = 0x14253647;
		for (let length = 0; length < 70; length++) {
			for (let trial = 0; trial < 4; trial++) {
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
