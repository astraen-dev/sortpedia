import implementationSource from '../tree-variants.ts?raw';
import type { AlgorithmInfo } from '../types';

export const data: AlgorithmInfo = {
	id: 'cartesian-tree-sort',
	visualization: 'nodes',
	name: 'Cartesian Tree Sort',
	group: 'Comparison-Based',
	category: ['Tree', 'Heap'],
	complexity: {
		best: 'O(n)',
		average: 'O(n \\log n)',
		worst: 'O(n \\log n)',
		space: 'O(n)'
	},
	stable: false,
	adaptive: true,
	inPlace: false,
	description: 'Builds a min Cartesian tree and extracts roots through a priority queue.',
	details: {
		summary: 'Builds a min Cartesian tree and extracts roots through a priority queue.',
		steps: [
			'Build the Cartesian tree with a monotonic stack.',
			'Extract the smallest available subtree root.',
			'Add that root’s children to the priority queue and repeat.'
		],
		advantages: [
			'Tree construction is linear.',
			'Can exploit nearly sorted input through a small queue.'
		],
		disadvantages: ['Uses a tree and priority queue.', 'Equal keys have no stability guarantee.'],
		funFacts: [
			'An in-order walk of a Cartesian tree reproduces the input sequence, while its root holds a minimum value.',
			'Extracting a root exposes its children as the next candidates for the priority queue.',
			'A monotonic stack builds the min Cartesian tree in linear time. The later priority-queue extraction, rather than tree construction, accounts for this implementation’s logarithmic factor.'
		],
		javascript: implementationSource,
		codeLanguage: 'TypeScript',
		codeFilename: 'tree-variants.ts'
	}
};
