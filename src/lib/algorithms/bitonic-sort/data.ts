import implementationSource from '../parallel-variants.ts?raw';
import type { AlgorithmInfo } from '../types';

export const data: AlgorithmInfo = {
	id: 'bitonic-sort',
	name: 'Bitonic Sort',
	group: 'Specialized',
	category: ['Parallel'],
	complexity: {
		best: 'O(n (\\log n)^2)',
		average: 'O(n (\\log n)^2)',
		worst: 'O(n (\\log n)^2)',
		space: 'O(n)'
	},
	stable: false,
	adaptive: false,
	inPlace: false,
	description: 'Runs fixed compare-exchange stages that build and merge bitonic sequences.',
	details: {
		summary: 'Runs fixed compare-exchange stages that build and merge bitonic sequences.',
		steps: [
			'Pad logical wires to a power of two.',
			'Alternate ascending and descending runs.',
			'Apply compare-exchange stages until all wires are ordered.'
		],
		advantages: [
			'Fixed network pattern maps to parallel hardware.',
			'Data-independent comparison schedule.'
		],
		disadvantages: [
			'More comparisons than efficient serial sorts.',
			'Padding needs extra storage.'
		],
		funFacts: [
			'A bitonic sorting network uses the same comparator schedule regardless of the input values.',
			'This implementation pads non-power-of-two inputs with virtual Infinity wires that disappear from the final result.',
			'Its compare-exchange partner is found with a bitwise XOR between a wire index and the current stride. That one rule generates the fixed pairing pattern across every network stage.'
		],
		javascript: implementationSource,
		codeLanguage: 'TypeScript',
		codeFilename: 'parallel-variants.ts'
	}
};
