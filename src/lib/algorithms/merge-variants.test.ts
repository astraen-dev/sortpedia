import { describe, expect, it } from 'vitest';
import {
	bottomUpMergeSort,
	inPlaceMergeSort,
	naturalMergeSort,
	parallelMergeSort
} from './merge-variants';
import { NumericTrace } from './trace';

const variants = {
	bottomUpMergeSort,
	naturalMergeSort,
	inPlaceMergeSort,
	parallelMergeSort
};

const examples = [
	[],
	[7],
	[2, 1],
	[1, 2, 3, 4],
	[4, 3, 2, 1],
	[3, -1, 3, 0, -1, 9],
	[5, 1, 5, 2, 5, 0, 5]
];

describe.each(Object.entries(variants))('%s', (_name, sort) => {
	it('sorts fixed and random inputs and replays every write', () => {
		let seed = 0x12345678;
		const next = () => {
			seed ^= seed << 13;
			seed ^= seed >>> 17;
			seed ^= seed << 5;
			return seed >>> 0;
		};
		const cases = [...examples];
		for (let trial = 0; trial < 100; trial++) {
			cases.push(Array.from({ length: next() % 60 }, () => (next() % 41) - 20));
		}
		for (const input of cases) {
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
