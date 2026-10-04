import type { AlgorithmInfo } from '../types';

export const data: AlgorithmInfo = {
	name: 'Randomized Quick Sort',
	group: 'Comparison-Based',
	category: ['Divide and Conquer', 'Probabilistic'],
	stable: false,
	adaptive: false,
	inPlace: true,
	description: 'Chooses a random pivot before each quicksort partition.',
	id: 'randomized-quick-sort',
	complexity: {
		best: 'O(n \\log n)',
		average: 'O(n \\log n)',
		worst: 'O(n^2)',
		space: 'O(\\log n)'
	},
	details: {
		summary:
			'Random pivot selection makes the expected split independent of input order. A Lomuto partition places the pivot and recursively sorts the two sides.',
		steps: [
			'Choose an index uniformly at random in the current range.',
			'Move that value to the end and partition smaller values before it.',
			'Recurse on both sides of the pivot.'
		],
		advantages: ['Expected O(n log n) comparisons on any fixed input.', 'In-place partitioning.'],
		disadvantages: [
			'Worst case remains quadratic.',
			'Random choices make traces vary between runs.'
		],
		funFacts: [
			'Random pivot choice removes the fixed last-pivot worst-case pattern for already sorted input, though unlucky choices can still occur.',
			'This implementation recurses into the smaller partition first, keeping recursion depth logarithmic even for lopsided splits.',
			'The random pivot is moved to the end before a Lomuto partition, so the rest of the trace resembles ordinary Quick Sort. Two runs on identical data may choose different pivots and take different paths.'
		],
		javascript:
			'function randomizedQuickSort(a) {\n  function sort(lo, hi) {\n    if (lo >= hi) return;\n    const random = lo + Math.floor(Math.random() * (hi - lo + 1));\n    [a[random], a[hi]] = [a[hi], a[random]];\n    const pivot = a[hi]; let wall = lo;\n    for (let i = lo; i < hi; i++)\n      if (a[i] < pivot) [a[i], a[wall]] = [a[wall], a[i]], wall++;\n    [a[wall], a[hi]] = [a[hi], a[wall]];\n    sort(lo, wall - 1); sort(wall + 1, hi);\n  }\n  sort(0, a.length - 1); return a;\n}'
	}
};
