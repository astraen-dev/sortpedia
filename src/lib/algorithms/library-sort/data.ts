import implementationSource from '../simple-variants.ts?raw';
import type { AlgorithmInfo } from '../types';

export const data: AlgorithmInfo = {
	id: 'library-sort',
	name: 'Library Sort',
	group: 'Comparison-Based',
	category: ['Insertion', 'Probabilistic'],
	complexity: {
		best: 'O(n \\log n)',
		average: 'O(n^2)',
		worst: 'O(n^2)',
		space: 'O(n)'
	},
	stable: false,
	adaptive: false,
	inPlace: false,
	description:
		'Inserts randomized input into a sorted sparse array and periodically rebalances gaps.',
	details: {
		summary:
			'Inserts randomized input into a sorted sparse array and periodically rebalances gaps.',
		steps: [
			'Shuffle input values.',
			'Binary-search the occupied keys for insertion rank.',
			'Insert in a nearby gap; rebalance sparse slots at doubling rounds.'
		],
		advantages: [
			'Gaps reduce local moves when space is available.',
			'Shows the idea behind gapped insertion.'
		],
		disadvantages: [
			'This visualization scans and shifts occupied positions, so its runtime is quadratic.',
			'Random shuffling removes stability.'
		],
		funFacts: [
			'The name comes from leaving empty spaces on a bookshelf so a newly acquired book can be inserted without shifting every later book.',
			'The original paper is titled **Insertion Sort is O(n log n)**; that high-probability bound applies to its canonical method, while this visual version uses simpler quadratic-time scans.',
			'A rebalance spreads the occupied keys across more physical slots without changing their logical order. This version also shuffles input before inserting, but its simple position scans do not inherit the original paper’s speed bound.'
		],
		javascript: implementationSource,
		codeLanguage: 'TypeScript',
		codeFilename: 'simple-variants.ts'
	},
	warningThreshold: 100
};
