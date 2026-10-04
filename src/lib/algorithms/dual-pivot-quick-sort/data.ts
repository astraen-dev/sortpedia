import type { AlgorithmInfo } from '../types';

export const data: AlgorithmInfo = {
	name: 'Dual-Pivot Quick Sort',
	group: 'Comparison-Based',
	category: ['Divide and Conquer', 'Exchange'],
	stable: false,
	adaptive: false,
	inPlace: true,
	description: 'Uses two pivots to form three quicksort partitions.',
	id: 'dual-pivot-quick-sort',
	complexity: {
		best: 'O(n \\log n)',
		average: 'O(n \\log n)',
		worst: 'O(n^2)',
		space: 'O(n)'
	},
	details: {
		summary:
			'The outer values become ordered pivots. A single scan groups values below the first pivot, between pivots, and above the second; each group is recursively sorted.',
		steps: [
			'Order two pivots at the ends of the range.',
			'Scan and move values into three partitions.',
			'Put pivots in their final positions and sort each partition.'
		],
		advantages: ['Partitions into three regions in one scan.', 'Uses in-place swaps.'],
		disadvantages: ['Unstable.', 'Worst case is quadratic without pivot safeguards.'],
		funFacts: [
			'Two pivots create three partitions and can both reach their final positions after one partition pass.',
			'OpenJDK uses a highly optimized dual-pivot Quicksort for primitive arrays; the visual version here uses a simpler partition.',
			'If the two selected pivots have the same value, this implementation skips sorting the middle region. Values outside that equal-pivot block still receive recursive calls on the left and right.'
		],
		javascript:
			'function dualPivotQuickSort(a) {\n  function sort(lo, hi) {\n    if (lo >= hi) return;\n    if (a[lo] > a[hi]) [a[lo], a[hi]] = [a[hi], a[lo]];\n    const p = a[lo], q = a[hi]; let lt = lo + 1, gt = hi - 1, i = lt;\n    while (i <= gt) {\n      if (a[i] < p) [a[i], a[lt]] = [a[lt], a[i]], lt++, i++;\n      else if (a[i] > q) {\n        while (i < gt && a[gt] > q) gt--;\n        [a[i], a[gt]] = [a[gt], a[i]]; gt--;\n        if (a[i] < p) [a[i], a[lt]] = [a[lt], a[i]], lt++;\n        i++;\n      } else i++;\n    }\n    lt--; gt++;\n    [a[lo], a[lt]] = [a[lt], a[lo]];\n    [a[hi], a[gt]] = [a[gt], a[hi]];\n    sort(lo, lt - 1); if (p < q) sort(lt + 1, gt - 1); sort(gt + 1, hi);\n  }\n  sort(0, a.length - 1); return a;\n}'
	}
};
