import { describe, expect, it } from 'vitest';
import { NumericTrace } from './trace';
import { cartesianTreeSort, skipListSort, splaySort, treapSort } from './tree-variants';

describe.each([
	['splay sort', splaySort],
	['treap sort', treapSort],
	['cartesian tree sort', cartesianTreeSort],
	['skip list sort', skipListSort]
] as const)('%s', (_name, sort) => {
	it('sorts varied inputs and emits replayable writes', () => {
		const inputs = [[], [1], [2, 1], [1, 2, 3, 4], [4, 3, 2, 1], [2, 2, 1, 1, 3, 3]];
		let state = 0x13579bdf;
		for (let trial = 0; trial < 100; trial++) {
			inputs.push(
				Array.from({ length: trial % 50 }, () => {
					state = (Math.imul(state, 1103515245) + 12345) | 0;
					return ((state >>> 0) % 21) - 10;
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
