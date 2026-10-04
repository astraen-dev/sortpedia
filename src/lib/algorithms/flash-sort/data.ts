import implementationSource from '../distribution-variants.ts?raw';
import type { AlgorithmInfo } from '../types';

export const data: AlgorithmInfo = {
	id: 'flash-sort',
	name: 'Flashsort',
	group: 'Non-Comparison-Based',
	category: ['Bucket'],
	complexity: {
		best: 'O(n)',
		average: 'O(n)',
		worst: 'O(n^2)',
		space: 'O(n)'
	},
	stable: false,
	adaptive: false,
	inPlace: false,
	description:
		'Classifies values, permutes them into range classes, then finishes with insertion sort.',
	details: {
		summary:
			'Classifies values, permutes them into range classes, then finishes with insertion sort.',
		steps: [
			'Count values in approximate range classes.',
			'Cycle-permute values into their class segments.',
			'Insertion-sort the nearly ordered array.'
		],
		advantages: [
			'Near-linear behavior on suitable uniform data.',
			'Permutation uses a small class-count vector.'
		],
		disadvantages: ['Bad distributions make cleanup quadratic.', 'Unstable.'],
		funFacts: [
			'Flashsort combines range classification, an in-situ permutation, and a final insertion-sort cleanup.',
			'This implementation chooses roughly 43% as many classes as values for larger arrays.',
			'Karl-Dietrich Neubert’s method moves values into approximate classes, not their exact final indices. The final insertion pass resolves the remaining disorder inside and near those classes.',
			'The cycle permutation reuses input slots rather than building a sorted copy; that movement can change the order of equal-key records, so Flashsort is not stable.'
		],
		javascript: implementationSource,
		codeLanguage: 'TypeScript',
		codeFilename: 'distribution-variants.ts'
	},
	warningThreshold: 100
};
