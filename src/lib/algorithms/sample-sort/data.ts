import implementationSource from '../parallel-variants.ts?raw';
import type { AlgorithmInfo } from '../types';

export const data: AlgorithmInfo = {
	id: 'sample-sort',
	name: 'Sample Sort',
	group: 'Specialized',
	category: ['Parallel', 'Bucket'],
	complexity: {
		best: 'O(n \\log n)',
		average: 'O(n \\log n)',
		worst: 'O(n \\log n)',
		space: 'O(n)'
	},
	stable: true,
	adaptive: false,
	inPlace: false,
	description: 'Chooses sample splitters, partitions data, sorts buckets, and concatenates them.',
	details: {
		summary: 'Chooses sample splitters, partitions data, sorts buckets, and concatenates them.',
		steps: [
			'Sample input to choose ordered splitters.',
			'Send values to non-overlapping value ranges.',
			'Merge-sort each bucket, then gather in order.'
		],
		advantages: ['Buckets can be sorted independently.', 'Handles broad value distributions.'],
		disadvantages: [
			'Poor splitters can skew bucket sizes.',
			'Uses extra buckets and merge buffers.'
		],
		funFacts: [
			'Sample values choose splitters, and those splitters decide which independent value-range bucket receives each input.',
			'Equal values follow the same splitter boundary in this implementation, and stable local merges preserve their order.',
			'This demo samples evenly spaced input positions, then sorts those values to choose splitters. Sampling affects how balanced the buckets are, but every bucket boundary still preserves correctness.'
		],
		javascript: implementationSource,
		codeLanguage: 'TypeScript',
		codeFilename: 'parallel-variants.ts'
	}
};
