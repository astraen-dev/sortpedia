import type { AlgorithmInfo } from '../types';
import grailSource from './GrailSort.h?raw';

export const data: AlgorithmInfo = {
	id: 'grail-sort',
	name: 'Grail Sort',
	group: 'Comparison-Based',
	category: ['Hybrid', 'Divide and Conquer'],
	complexity: {
		best: 'O(n \\log n)',
		average: 'O(n \\log n)',
		worst: 'O(n \\log n)',
		space: 'O(1)'
	},
	stable: true,
	adaptive: false,
	inPlace: true,
	description:
		'A stable block merge sort using internal keys and a constant amount of extra sort memory.',
	details: {
		summary:
			'Andrey Astrelin’s GrailSort collects distinct internal keys, builds sorted blocks, combines those blocks, then merges the reserved keys back into the result. This visualization runs the original C++ algorithm compiled to WebAssembly and records its comparisons and writes.',
		steps: [
			'Collect distinct internal keys and, when possible, a work buffer inside the input.',
			'Build small sorted blocks and combine them with tagged block merges.',
			'Sort the reserved keys and merge them with the rest of the array.'
		],
		advantages: [
			'Stable O(n log n) worst-case sorting with constant extra sort memory.',
			'Works with duplicate-heavy inputs through a fallback merge path.'
		],
		disadvantages: [
			'Far more intricate than ordinary merge sort.',
			'The browser visualization records a separate operation trace, which uses additional memory.'
		],
		funFacts: [
			'GrailSort borrows distinct values from its own input as internal keys for tagging blocks during merging.',
			'When an input has too few distinct keys for the usual internal buffer, the original implementation switches to a stable fallback path.',
			'Andrey Astrelin released the original C++ GrailSort under the MIT license. SortPedia compiles that implementation to WebAssembly and logs its comparisons and writes for the node and bar visualizations.'
		],
		javascript: grailSource,
		codeLanguage: 'C++',
		codeFilename: 'GrailSort.h'
	}
};
