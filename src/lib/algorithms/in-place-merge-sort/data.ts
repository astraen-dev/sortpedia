import implementationSource from '../merge-variants.ts?raw';
import type { AlgorithmInfo } from '../types';

export const data: AlgorithmInfo = {
	id: 'in-place-merge-sort',
	warningThreshold: 500,
	name: 'In-Place Merge Sort',
	group: 'Comparison-Based',
	category: ['Divide and Conquer'],
	complexity: {
		best: 'O(n \\log n)',
		average: 'O(n^2)',
		worst: 'O(n^2)',
		space: 'O(\\log n)'
	},
	stable: true,
	adaptive: false,
	inPlace: true,
	description: 'Recursively sorts halves and stably rotation-merges them without a value buffer.',
	details: {
		summary: 'Recursively sorts halves and stably rotation-merges them without a value buffer.',
		steps: [
			'Sort each half recursively.',
			'Compare the heads of neighboring sorted runs.',
			'Rotate an out-of-order right value into the left run.'
		],
		advantages: ['Stable and uses no auxiliary value array.', 'Every move is visible as a write.'],
		disadvantages: [
			'Rotation merging can require quadratic moves.',
			'This is a rotation variant, not a block merge sort.'
		],
		funFacts: [
			'This rotation merge keeps its values inside the input array instead of allocating a full merge buffer.',
			'One out-of-order value from the right run can shift many left-run values, so saving memory can cost quadratic writes.',
			'The algorithm stays stable by leaving equal values from the left run ahead of equal values from the right. It is a rotation merge, distinct from block-merge designs such as GrailSort that borrow internal keys.'
		],
		javascript: implementationSource,
		codeLanguage: 'TypeScript',
		codeFilename: 'merge-variants.ts'
	}
};
