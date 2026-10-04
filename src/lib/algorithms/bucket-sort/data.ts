import implementationSource from '../distribution-variants.ts?raw';
import type { AlgorithmInfo } from '../types';

export const data: AlgorithmInfo = {
	id: 'bucket-sort',
	name: 'Bucket Sort',
	group: 'Non-Comparison-Based',
	category: ['Bucket'],
	complexity: {
		best: 'O(n)',
		average: 'O(n)',
		worst: 'O(n^2)',
		space: 'O(n)'
	},
	stable: true,
	adaptive: false,
	inPlace: false,
	description: 'Places values in range buckets, sorts each bucket, and concatenates them.',
	details: {
		summary: 'Places values in range buckets, sorts each bucket, and concatenates them.',
		steps: [
			'Find the input range and choose buckets.',
			'Distribute values by normalized range.',
			'Sort within each bucket and concatenate.'
		],
		advantages: [
			'Fast when values distribute evenly.',
			'Bucket sorting can preserve equal-value order.'
		],
		disadvantages: ['Skewed input can produce a large bucket.', 'Needs extra bucket storage.'],
		funFacts: [
			'This version creates as many buckets as input values, so uniformly spread data leaves only a few values in each bucket on average.',
			'If every value lands in one bucket, its local insertion sort becomes the expensive part.',
			'The bucket index is calculated from the minimum and maximum found in the current input, so the implementation does not need a fixed value interval supplied in advance.',
			'Concatenation needs no final comparison merge: every key routed to an earlier range bucket is less than or equal to every key routed to a later bucket.'
		],
		javascript: implementationSource,
		codeLanguage: 'TypeScript',
		codeFilename: 'distribution-variants.ts'
	}
};
