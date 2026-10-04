import implementationSource from '../parallel-variants.ts?raw';
import type { AlgorithmInfo } from '../types';

export const data: AlgorithmInfo = {
	id: 'batcher-odd-even-merge-sort',
	name: 'Batcher Odd-Even Merge Sort',
	group: 'Specialized',
	category: ['Parallel'],
	complexity: {
		best: 'O(n (\\log n)^2)',
		average: 'O(n (\\log n)^2)',
		worst: 'O(n (\\log n)^2)',
		space: 'O(n)'
	},
	stable: false,
	adaptive: false,
	inPlace: false,
	description: 'Uses Batcher’s odd-even merge network to sort power-of-two wires.',
	details: {
		summary: 'Uses Batcher’s odd-even merge network to sort power-of-two wires.',
		steps: [
			'Sort two halves with the same network.',
			'Merge alternating subsequences recursively.',
			'Compare neighboring wires at each merge stage.'
		],
		advantages: [
			'Fixed network supports parallel scheduling.',
			'Works for any input after padding.'
		],
		disadvantages: ['Uses many comparators.', 'Padding adds auxiliary memory.'],
		funFacts: [
			'Batcher’s merge network recursively separates odd and even positions before its final compare-exchange stage.',
			'Its fixed comparator pattern can be scheduled in parallel hardware even though the site plays the steps sequentially.',
			'Virtual Infinity wires pad non-power-of-two inputs to a complete network. They finish on the right, and the visualizer writes back only the real input positions.'
		],
		javascript: implementationSource,
		codeLanguage: 'TypeScript',
		codeFilename: 'parallel-variants.ts'
	}
};
