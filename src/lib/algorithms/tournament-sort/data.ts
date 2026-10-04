import type { AlgorithmInfo } from '../types';

export const data: AlgorithmInfo = {
	name: 'Tournament Sort',
	group: 'Comparison-Based',
	category: ['Selection', 'Tree'],
	stable: true,
	adaptive: false,
	inPlace: false,
	description: 'Uses a winner tree to repeatedly select the smallest remaining value.',
	id: 'tournament-sort',
	visualization: 'nodes',
	complexity: {
		best: 'O(n \\log n)',
		average: 'O(n \\log n)',
		worst: 'O(n \\log n)',
		space: 'O(n)'
	},
	details: {
		summary:
			'A tournament tree records the smaller competitor at each internal node. After outputting the champion, only its path to the root must be replayed.',
		steps: [
			'Build a complete winner tree over input positions.',
			'Output the winner at its root.',
			'Remove its leaf and replay matches along that leaf’s path.'
		],
		advantages: ['O(n log n) comparisons.', 'Ties can be resolved by input order.'],
		disadvantages: ['Needs O(n) extra memory for its tree and input copy.'],
		funFacts: [
			'After removing the champion, only matches on that leaf’s path to the root need to be replayed.',
			'Ties go to the earlier input position in this winner tree, preserving the order of equal values.',
			'The original values stay in a separate copy while winner-tree leaves are retired one by one. That prevents writing sorted output over a competitor that still needs to play another match.'
		],
		javascript:
			'function tournamentSort(a) {\n  const source = [...a], n = a.length;\n  let size = 1; while (size < n) size *= 2;\n  const tree = Array(2 * size).fill(-1);\n  for (let i = 0; i < n; i++) tree[size + i] = i;\n  const win = (x, y) => x < 0 ? y : y < 0 ? x : source[x] <= source[y] ? x : y;\n  for (let i = size - 1; i > 0; i--) tree[i] = win(tree[2 * i], tree[2 * i + 1]);\n  for (let out = 0; out < n; out++) {\n    const index = tree[1]; a[out] = source[index];\n    let node = size + index; tree[node] = -1;\n    while (node > 1) { node = Math.floor(node / 2); tree[node] = win(tree[2 * node], tree[2 * node + 1]); }\n  }\n  return a;\n}'
	}
};
