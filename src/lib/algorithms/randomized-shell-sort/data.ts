import implementationSource from '../simple-variants.ts?raw';
import type { AlgorithmInfo } from '../types';

export const data: AlgorithmInfo = {
	id: 'randomized-shell-sort',
	warningThreshold: 500,
	name: 'Randomized Shellsort',
	group: 'Comparison-Based',
	category: ['Insertion', 'Probabilistic'],
	complexity: {
		best: 'O(n)',
		average: 'O(n^2)',
		worst: 'O(n^2)',
		space: 'O(1)'
	},
	stable: false,
	adaptive: true,
	inPlace: true,
	description: 'Runs Shellsort gap passes in random order, ending with gap one.',
	details: {
		summary: 'Runs Shellsort gap passes in random order, ending with gap one.',
		steps: [
			'Build the usual halving gap set.',
			'Shuffle the non-unit gaps.',
			'Run gapped insertion passes, then a final gap-one pass.'
		],
		advantages: [
			'Final pass guarantees sorted output.',
			'Random gap order changes the learning trace.'
		],
		disadvantages: [
			'This educational variant is distinct from Goodrich’s oblivious randomized Shellsort.',
			'Worst case remains quadratic.'
		],
		funFacts: [
			'The shuffled gap order changes the trace between runs, but the final gap-one insertion pass still guarantees a sorted result.',
			'Michael Goodrich’s data-oblivious randomized Shellsort is a different algorithm from this educational random-gap variation.',
			'Shellsort works on interleaved subsequences separated by a gap. Changing the gap order changes which distant inversions are removed first, so identical inputs can produce different counts of moves across runs.'
		],
		javascript: implementationSource,
		codeLanguage: 'TypeScript',
		codeFilename: 'simple-variants.ts'
	}
};
