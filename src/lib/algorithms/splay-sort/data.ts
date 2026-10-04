import implementationSource from '../tree-variants.ts?raw';
import type { AlgorithmInfo } from '../types';

export const data: AlgorithmInfo = {
	id: 'splay-sort',
	visualization: 'nodes',
	name: 'Splay Sort',
	group: 'Comparison-Based',
	category: ['Tree'],
	complexity: {
		best: 'O(n)',
		average: 'O(n \\log n)',
		worst: 'O(n^2)',
		space: 'O(n)'
	},
	stable: false,
	adaptive: true,
	inPlace: false,
	description: 'Inserts values into a self-adjusting splay tree, then traverses it in order.',
	details: {
		summary: 'Inserts values into a self-adjusting splay tree, then traverses it in order.',
		steps: [
			'Splay the nearest searched node to the root.',
			'Insert each value at the root or increase its duplicate count.',
			'Traverse the tree in order to output values.'
		],
		advantages: [
			'Amortized logarithmic tree operations.',
			'Recently touched keys move near the root.'
		],
		disadvantages: [
			'Individual insertions can take linear time.',
			'Stores a tree alongside the input.'
		],
		funFacts: [
			'A splay tree moves a recently accessed node toward the root through rotations without storing a balance factor at each node.',
			'Sleator and Tarjan proved logarithmic **amortized** cost per tree operation, even though an individual operation can be linear.',
			'Splaying uses zig-zig and zig-zag rotation patterns to pull a searched value toward the root. The node view exposes the resulting links before an in-order traversal emits the sorted sequence.'
		],
		javascript: implementationSource,
		codeLanguage: 'TypeScript',
		codeFilename: 'tree-variants.ts'
	}
};
