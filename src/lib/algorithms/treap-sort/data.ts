import implementationSource from '../tree-variants.ts?raw';
import type { AlgorithmInfo } from '../types';

export const data: AlgorithmInfo = {
	id: 'treap-sort',
	visualization: 'nodes',
	name: 'Treap Sort',
	group: 'Comparison-Based',
	category: ['Tree', 'Probabilistic'],
	complexity: {
		best: 'O(n \\log n)',
		average: 'O(n \\log n)',
		worst: 'O(n^2)',
		space: 'O(n)'
	},
	stable: false,
	adaptive: false,
	inPlace: false,
	description: 'Combines binary-search ordering with random heap priorities.',
	details: {
		summary: 'Combines binary-search ordering with random heap priorities.',
		steps: [
			'Assign each inserted key a random priority.',
			'Rotate tree nodes to maintain the heap property.',
			'Traverse keys in order.'
		],
		advantages: [
			'Expected logarithmic insertion time.',
			'Random priorities resist input-order bias.'
		],
		disadvantages: ['Uses O(n) tree memory.', 'Worst-case shape remains possible.'],
		funFacts: [
			'A treap combines binary-search ordering by key with heap ordering by a separate random priority.',
			'The same input values can form different treap shapes on separate runs because priorities are sampled again.',
			'Rotations repair the priority heap property without breaking binary-search ordering by key. That is why an in-order walk still yields sorted values even though the random tree shape changes.'
		],
		javascript: implementationSource,
		codeLanguage: 'TypeScript',
		codeFilename: 'tree-variants.ts'
	}
};
