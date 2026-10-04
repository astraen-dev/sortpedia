import { describe, expect, it } from 'vitest';
import {
	bucketSort,
	distributedBucketSort,
	flashSort,
	pigeonholeSort,
	spreadSort
} from './distribution-variants';
import { NumericTrace } from './trace';

describe.each([
	['bucket sort', bucketSort],
	['distributed bucket sort', distributedBucketSort],
	['pigeonhole sort', pigeonholeSort],
	['flashsort', flashSort],
	['spreadsort', spreadSort]
] as const)('%s', (_name, sort) => {
	it('sorts integer inputs and replays every write', () => {
		const inputs = [[], [1], [2, 1], [1, 2, 3, 4], [4, 3, 2, 1], [2, 2, 1, 1, 3, 3]];
		let state = 0x2468ace0;
		for (let trial = 0; trial < 100; trial++) {
			inputs.push(
				Array.from({ length: trial % 60 }, () => {
					state = (Math.imul(state, 1664525) + 1013904223) | 0;
					return ((state >>> 0) % 101) - 50;
				})
			);
		}
		for (const input of inputs) {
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
	});
});
