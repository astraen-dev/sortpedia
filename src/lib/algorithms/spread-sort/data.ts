import implementationSource from '../distribution-variants.ts?raw';
import type { AlgorithmInfo } from '../types';

export const data: AlgorithmInfo = {
	id: 'spread-sort',
	name: 'Integer Spreadsort',
	group: 'Specialized',
	category: ['Radix', 'Hybrid'],
	complexity: {
		best: 'O(n)',
		average: 'O(n)',
		worst: 'O(n)',
		space: 'O(1)'
	},
	stable: false,
	adaptive: false,
	inPlace: true,
	description:
		'Partitions signed 32-bit integers by high-order bits and comparison-sorts small leaves.',
	details: {
		summary:
			'Partitions signed 32-bit integers by high-order bits and comparison-sorts small leaves.',
		steps: [
			'Flip the sign bit to form sortable unsigned keys.',
			'Split each range on its highest remaining bit.',
			'Use insertion sort for small partitions.'
		],
		advantages: ['Bounded 32-bit key width yields linear work.', 'Uses in-place partitioning.'],
		disadvantages: ['Only accepts signed 32-bit integers.', 'Unstable.'],
		funFacts: [
			'Flipping the sign bit maps signed 32-bit integers into unsigned keys with the same ascending order.',
			'The visual implementation switches from radix partitions to insertion sort when a partition has 16 or fewer values.',
			'Boost’s full Spreadsort family supports several key types, including integers, floating-point values, and strings. This educational visualization implements only signed 32-bit integer keys.',
			'Its high-bit-first splits differ from least-significant-digit radix sort: a partition’s top bit is settled before either half recurses on lower bits.'
		],
		javascript: implementationSource,
		codeLanguage: 'TypeScript',
		codeFilename: 'distribution-variants.ts'
	}
};
