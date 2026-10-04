import implementationSource from '../distribution-variants.ts?raw';
import type { AlgorithmInfo } from '../types';

export const data: AlgorithmInfo = {
	id: 'distributed-bucket-sort',
	name: 'Distributed Bucket Sort',
	group: 'Specialized',
	category: ['Bucket', 'Parallel'],
	complexity: {
		best: 'O(n)',
		average: 'O(n \\log n)',
		worst: 'O(n \\log n)',
		space: 'O(n)'
	},
	stable: true,
	adaptive: false,
	inPlace: false,
	description: 'Shows map, shuffle, local sort, and gather phases across virtual workers.',
	details: {
		summary: 'Shows map, shuffle, local sort, and gather phases across virtual workers.',
		steps: [
			'Split input among logical mappers.',
			'Shuffle each value to a range bucket assigned to a worker.',
			'Sort each worker bucket and gather in bucket order.'
		],
		advantages: [
			'Exposes the data-partitioning pattern used in distributed sort.',
			'Independent buckets can be sorted concurrently.'
		],
		disadvantages: ['Current visualization uses logical workers.', 'Skewed buckets limit speedup.'],
		funFacts: [
			'Range routing guarantees every value from an earlier worker bucket is no greater than every value from a later bucket.',
			'The workers shown in the trace are logical partitions; the current browser implementation sorts them sequentially.',
			'The map, shuffle, local-sort, and gather stages mirror a common distributed sorting pattern. Here those workers are simulated in one browser worker so the event stream stays deterministic.',
			'Each logical worker uses merge sort for its assigned bucket, keeping local work bounded even when an unlucky range split sends most values to one worker.'
		],
		javascript: implementationSource,
		codeLanguage: 'TypeScript',
		codeFilename: 'distribution-variants.ts'
	}
};
