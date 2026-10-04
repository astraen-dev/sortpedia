import { describe, expect, it } from 'vitest';
import {
	dualPivotQuickSort,
	randomizedQuickSort,
	threeWayQuickSort,
	tournamentSort
} from './quick-heap-variants';
import { NumericTrace } from './trace';

describe.each([
	['randomized quicksort', randomizedQuickSort],
	['three-way quicksort', threeWayQuickSort],
	['dual-pivot quicksort', dualPivotQuickSort],
	['tournament sort', tournamentSort]
] as const)('%s', (_name, sort) => {
	it('sorts duplicate-heavy arrays and emits replayable events', () => {
		const inputs = [[], [1], [2, 1], [1, 1], [4, 3, 2, 1], [2, 2, 3, 1, 2, 3, 1]];
		let state = 0x87654321;
		for (let trial = 0; trial < 100; trial++) {
			inputs.push(
				Array.from({ length: trial % 50 }, () => {
					state = (Math.imul(state, 1664525) + 1013904223) | 0;
					return ((state >>> 0) % 15) - 7;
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
