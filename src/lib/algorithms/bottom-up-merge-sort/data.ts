import type { AlgorithmInfo } from '../types';

export const data: AlgorithmInfo = {
	name: 'Bottom-Up Merge Sort',
	group: 'Comparison-Based',
	category: ['Divide and Conquer'],
	stable: true,
	adaptive: false,
	inPlace: false,
	description: 'Iteratively merges adjacent runs of doubling length.',
	id: 'bottom-up-merge-sort',
	complexity: {
		best: 'O(n \\log n)',
		average: 'O(n \\log n)',
		worst: 'O(n \\log n)',
		space: 'O(n)'
	},
	details: {
		summary:
			'Bottom-up merge sort starts with runs of length one and repeatedly merges neighboring runs. It replaces recursion with passes of width 1, 2, 4, and so on.',
		steps: [
			'Treat every item as a sorted run of length one.',
			'Merge adjacent runs into a temporary buffer, choosing the left item on ties.',
			'Double run width after each full pass until one sorted run remains.'
		],
		advantages: ['Stable and predictable O(n log n) work.', 'Avoids recursion depth.'],
		disadvantages: ['Needs O(n) working memory.'],
		funFacts: [
			'Every single item is already a sorted run, so this merge sort can start directly with pairs instead of recursive calls.',
			'Its run widths double on each pass: 1, 2, 4, 8, and so on—even when the array length is not a power of two.',
			'If the input length is odd or not a power of two, a final unpaired run can pass through a round unchanged. It is already sorted, so the next wider merge still works without padding the array.'
		],
		javascript:
			'function bottomUpMergeSort(a) {\n  for (let width = 1; width < a.length; width *= 2) {\n    for (let start = 0; start < a.length; start += 2 * width) {\n      const mid = Math.min(start + width, a.length);\n      const end = Math.min(start + 2 * width, a.length);\n      const left = a.slice(start, mid), right = a.slice(mid, end);\n      let i = 0, j = 0, k = start;\n      while (i < left.length || j < right.length)\n        a[k++] = j === right.length ||\n          (i < left.length && left[i] <= right[j]) ? left[i++] : right[j++];\n    }\n  }\n  return a;\n}'
	}
};
