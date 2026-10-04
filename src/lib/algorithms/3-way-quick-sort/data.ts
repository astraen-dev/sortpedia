import type { AlgorithmInfo } from '../types';

export const data: AlgorithmInfo = {
	name: '3-Way Quick Sort',
	group: 'Comparison-Based',
	category: ['Divide and Conquer', 'Exchange'],
	stable: false,
	adaptive: true,
	inPlace: true,
	description: 'Partitions values into less than, equal to, and greater than a pivot.',
	id: '3-way-quick-sort',
	complexity: {
		best: 'O(n)',
		average: 'O(n \\log n)',
		worst: 'O(n^2)',
		space: 'O(n)'
	},
	details: {
		summary:
			'Dutch national flag partitioning groups all pivot-equal values in one pass. Recursion skips the equal group, which helps duplicate-heavy inputs.',
		steps: [
			'Choose a pivot from the current range.',
			'Keep three regions: smaller, equal, and larger values.',
			'Recurse only on the smaller and larger regions.'
		],
		advantages: ['Handles many duplicate keys efficiently.', 'Uses constant partition storage.'],
		disadvantages: ['Unstable.', 'A poor pivot can still cause quadratic work.'],
		funFacts: [
			'If every value equals the pivot, the equal region consumes the whole input in one partition pass.',
			'Its three moving regions echo the Dutch national flag problem: less than, equal to, and greater than the pivot.',
			'This version reads the middle value as its pivot without first moving it to an edge. After the scan, every pivot-equal element occupies the central region and is excluded from later recursive calls.'
		],
		javascript:
			'function threeWayQuickSort(a) {\n  function sort(lo, hi) {\n    if (lo >= hi) return;\n    const pivot = a[lo + Math.floor((hi - lo) / 2)];\n    let lt = lo, i = lo, gt = hi;\n    while (i <= gt) {\n      if (a[i] < pivot) [a[lt], a[i]] = [a[i], a[lt]], lt++, i++;\n      else if (a[i] > pivot) [a[i], a[gt]] = [a[gt], a[i]], gt--;\n      else i++;\n    }\n    sort(lo, lt - 1); sort(gt + 1, hi);\n  }\n  sort(0, a.length - 1); return a;\n}'
	}
};
