import implementationSource from '../distribution-variants.ts?raw';
import type { AlgorithmInfo } from '../types';

export const data: AlgorithmInfo = {
	id: 'pigeonhole-sort',
	name: 'Pigeonhole Sort',
	group: 'Non-Comparison-Based',
	category: ['Pigeonhole'],
	complexity: {
		best: 'O(n+R)',
		average: 'O(n+R)',
		worst: 'O(n+R)',
		space: 'O(R)'
	},
	stable: false,
	adaptive: false,
	inPlace: false,
	description: 'Uses one slot per integer key in the input range.',
	details: {
		summary: 'Uses one slot per integer key in the input range.',
		steps: [
			'Find minimum and maximum keys.',
			'Count occurrences in one pigeonhole per value.',
			'Emit keys in hole order.'
		],
		advantages: [
			'Linear in input length plus key range.',
			'Simple reconstruction for integer keys.'
		],
		disadvantages: [
			'Large key ranges consume too much memory.',
			'Only accepts safe integers with a bounded range.'
		],
		funFacts: [
			'A key range of R values needs R pigeonholes even if the input contains only a few distinct keys.',
			'The two passes first count values in their holes, then emit holes from smallest key to largest.',
			'Unlike Counting Sort with prefix sums, this numeric-only implementation reconstructs output by repeating each key as many times as its hole count; it does not retain separate identities for equal records.',
			'SortPedia caps the integer span at one million holes. Two far-apart values would otherwise request a huge array even though the input contains only two items.'
		],
		javascript: implementationSource,
		codeLanguage: 'TypeScript',
		codeFilename: 'distribution-variants.ts'
	},
	warningThreshold: 100
};
