import implementationSource from '../tree-variants.ts?raw';
import type { AlgorithmInfo } from '../types';

export const data: AlgorithmInfo = {
	id: 'skip-list-sort',
	visualization: 'nodes',
	name: 'Skip List Sort',
	group: 'Comparison-Based',
	category: ['Tree', 'Probabilistic'],
	complexity: {
		best: 'O(n \\log n)',
		average: 'O(n \\log n)',
		worst: 'O(n^2)',
		space: 'O(n)'
	},
	stable: true,
	adaptive: false,
	inPlace: false,
	description: 'Inserts values into a randomized multilevel linked list.',
	details: {
		summary: 'Inserts values into a randomized multilevel linked list.',
		steps: [
			'Search from upper skip levels down to the base list.',
			'Give each inserted value a random tower height.',
			'Read the bottom level in order.'
		],
		advantages: ['Expected logarithmic search and insertion.', 'Supports online insertions.'],
		disadvantages: ['Random towers use extra links.', 'Worst-case tower layout can degrade.'],
		funFacts: [
			'Repeated coin-flip-like choices determine how many upper levels each inserted value receives.',
			'Every value appears on the bottom level; higher levels are shortcuts over stretches of that sorted list.',
			'A node of height h appears on levels zero through h minus one. This makes the structure a towered network of horizontal shortcuts, which the node view can show more faithfully than bars.'
		],
		javascript: implementationSource,
		codeLanguage: 'TypeScript',
		codeFilename: 'tree-variants.ts'
	}
};
