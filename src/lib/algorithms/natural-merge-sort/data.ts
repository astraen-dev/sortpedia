import type { AlgorithmInfo } from '../types';

export const data: AlgorithmInfo = {
	name: 'Natural Merge Sort',
	group: 'Comparison-Based',
	category: ['Divide and Conquer', 'Hybrid'],
	stable: true,
	adaptive: true,
	inPlace: false,
	description: 'Finds ordered runs already present in the input and merges them.',
	id: 'natural-merge-sort',
	complexity: {
		best: 'O(n)',
		average: 'O(n \\log n)',
		worst: 'O(n \\log n)',
		space: 'O(n)'
	},
	details: {
		summary:
			'Natural merge sort scans for existing ascending or strictly descending runs. It reverses descending runs and merges adjacent runs until one remains.',
		steps: [
			'Scan the array for maximal ordered runs.',
			'Reverse strictly descending runs; equal keys stay in input order.',
			'Merge neighboring runs stably, then repeat.'
		],
		advantages: ['Linear behavior on already sorted input.', 'Stable handling of equal values.'],
		disadvantages: ['Requires an auxiliary merge buffer.'],
		funFacts: [
			'An already sorted array forms one natural run, so this implementation finishes without performing a merge.',
			'Only strictly descending runs are reversed; equal neighbors stay in their original order for stability.',
			'Tim Peters’s Timsort also looks for natural runs, then adds ideas such as minimum run lengths and galloping merges. This site’s natural merge sort keeps the run-detection idea without those extra policies.'
		],
		javascript:
			'function naturalMergeSort(a) {\n  const merge = (lo, mid, hi) => {\n    const x = a.slice(lo, mid), y = a.slice(mid, hi);\n    let i = 0, j = 0, k = lo;\n    while (i < x.length || j < y.length)\n      a[k++] = j === y.length || (i < x.length && x[i] <= y[j]) ? x[i++] : y[j++];\n  };\n  while (a.length > 1) {\n    const runs = [];\n    for (let lo = 0; lo < a.length;) {\n      let hi = lo + 1;\n      const down = hi < a.length && a[lo] > a[hi];\n      while (hi < a.length && (down ? a[hi - 1] > a[hi] : a[hi - 1] <= a[hi])) hi++;\n      if (down) a.splice(lo, hi - lo, ...a.slice(lo, hi).reverse());\n      runs.push([lo, hi]); lo = hi;\n    }\n    if (runs.length === 1) break;\n    for (let i = 0; i + 1 < runs.length; i += 2) merge(runs[i][0], runs[i][1], runs[i + 1][1]);\n  }\n  return a;\n}'
	}
};
