import implementationSource from '../merge-variants.ts?raw';
import type { AlgorithmInfo } from '../types';

export const data: AlgorithmInfo = {
	id: 'parallel-merge-sort',
	name: 'Parallel Merge Sort',
	group: 'Specialized',
	category: ['Parallel', 'Divide and Conquer'],
	complexity: {
		best: 'O(n \\log n)',
		average: 'O(n \\log n)',
		worst: 'O(n \\log n)',
		space: 'O(n)'
	},
	stable: true,
	adaptive: false,
	inPlace: false,
	description: 'Uses fork-join merge decomposition with independent output ranges.',
	details: {
		summary: 'Uses fork-join merge decomposition with independent output ranges.',
		steps: [
			'Recursively sort the two halves.',
			'Place a midpoint from one run by binary search in the other.',
			'Recursively merge the two disjoint output ranges.'
		],
		advantages: [
			'Shows where merge tasks can run concurrently.',
			'Stable choice for equal values.'
		],
		disadvantages: [
			'Current worker executes logical tasks sequentially.',
			'Uses a merge snapshot.'
		],
		funFacts: [
			'A binary search places one midpoint value and splits the remaining merge into two non-overlapping output regions.',
			'The browser trace shows where fork-join tasks could run concurrently; this demo computes those logical tasks in one worker.',
			'Unlike an ordinary left-to-right merge, each midpoint placement establishes two independent output ranges. The left original run wins ties, so splitting the work does not change the stable order.'
		],
		javascript: implementationSource,
		codeLanguage: 'TypeScript',
		codeFilename: 'merge-variants.ts'
	}
};
