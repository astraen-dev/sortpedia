import { describe, expect, it } from 'vitest';
import { suffixArrayInducedSort } from './sa-is';
import type { StringSortEvent } from './string-variants';
import { burstSort, StringTrace, trieSort } from './string-variants';

function compare(left: string, right: string) {
	const a = Array.from(left);
	const b = Array.from(right);
	for (let index = 0; index < Math.min(a.length, b.length); index++) {
		const delta = (a[index].codePointAt(0) as number) - (b[index].codePointAt(0) as number);
		if (delta) return delta;
	}
	return a.length - b.length;
}

describe.each([
	['trie sort', trieSort],
	['burstsort', burstSort]
] as const)('%s', (_name, sort) => {
	it('sorts strings and replays writes', () => {
		const cases = [
			[],
			[''],
			['b', 'a'],
			['ban', 'banana', 'band', 'a', '', 'ban'],
			['😀', 'é'],
			['😀', 'a', '😀a', 'é', 'a😀']
		];
		let seed = 0x1234abcd;
		for (let trial = 0; trial < 100; trial++) {
			cases.push(
				Array.from({ length: trial % 40 }, () => {
					seed = (Math.imul(seed, 1664525) + 1013904223) | 0;
					const length = (seed >>> 0) % 6;
					let value = '';
					for (let index = 0; index < length; index++) {
						seed = (Math.imul(seed, 1664525) + 1013904223) | 0;
						value += 'abc'[(seed >>> 0) % 3];
					}
					return value;
				})
			);
		}
		for (const input of cases) {
			const expected = [...input].sort(compare);
			const trace = new StringTrace([...input]);
			sort(trace);
			expect(trace.values).toEqual(expected);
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

it('SA-IS orders suffixes by code point on varied text', () => {
	const samples = ['', 'a', 'ab', 'ba', 'banana', 'mississippi', 'aaaaaa', '😀a😀', 'éaé'];
	let seed = 0x4321fedc;
	for (let length = 0; length < 90; length++) {
		let value = '';
		for (let index = 0; index < length; index++) {
			seed = (Math.imul(seed, 1664525) + 1013904223) | 0;
			value += 'abc'[(seed >>> 0) % 3];
		}
		samples.push(value);
	}
	for (const sample of samples) {
		const characters = Array.from(sample);
		const expected = characters
			.map((_, index) => index)
			.sort((left, right) =>
				compare(characters.slice(left).join(''), characters.slice(right).join(''))
			);
		const events: StringSortEvent[] = [];
		const actual = suffixArrayInducedSort(sample, events);
		expect(actual).toEqual(expected);
		if (characters.length > 2) expect(events.at(-1)?.suffixOrder).toEqual(expected);
	}
});
