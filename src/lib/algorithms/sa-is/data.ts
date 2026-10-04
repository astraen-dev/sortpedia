import implementationSource from '../sa-is.ts?raw';
import type { AlgorithmInfo } from '../types';

export const data: AlgorithmInfo = {
	name: 'Suffix Array Induced Sorting (SA-IS)',
	mode: 'suffix',
	group: 'Specialized',
	category: ['Suffix'],
	complexity: {
		best: 'O(n + σ log σ)',
		average: 'O(n + σ log σ)',
		worst: 'O(n + σ log σ)',
		space: 'O(n + σ)'
	},
	stable: false,
	adaptive: false,
	inPlace: false,
	description: 'Builds the suffix array of one text by classifying and inducing suffix positions.',
	id: 'sa-is',
	details: {
		summary: 'Builds the suffix array of one text by classifying and inducing suffix positions.',
		steps: [
			'Classify suffix positions as L-type or S-type and locate LMS positions.',
			'Induce a provisional suffix order from LMS seeds.',
			'Rank LMS substrings recursively and induce the final order.'
		],
		advantages: [
			'Linear induced-sorting core after alphabet compression.',
			'Useful for indexing and text search.'
		],
		disadvantages: [
			'Output is suffix positions, not a reordered input string.',
			'Alphabet compression sorts distinct code points first.'
		],
		funFacts: [
			'LMS means **leftmost S-type**; ordering these special substrings creates the smaller recursive problem.',
			'SA-IS returns starting positions of suffixes in sorted order, not a rearranged copy of the text.',
			'Before induced sorting, the Unicode wrapper maps distinct code points to compact integer ranks. Sorting that alphabet adds work beyond the linear-time SA-IS core described for integer alphabets.'
		],
		javascript: implementationSource,
		codeLanguage: 'TypeScript',
		codeFilename: 'sa-is.ts'
	}
};
