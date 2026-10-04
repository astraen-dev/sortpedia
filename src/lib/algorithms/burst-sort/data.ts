import implementationSource from '../string-variants.ts?raw';
import type { AlgorithmInfo } from '../types';

export const data: AlgorithmInfo = {
	name: 'Burstsort',
	mode: 'strings',
	group: 'Specialized',
	category: ['String', 'Tree', 'Cache-Efficient'],
	complexity: {
		best: 'O(L)',
		average: 'O(L + n log n)',
		worst: 'O(L + n log n)',
		space: 'O(L)'
	},
	stable: true,
	adaptive: false,
	inPlace: false,
	description:
		'Keeps strings in trie buckets and bursts full buckets into deeper character branches.',
	id: 'burst-sort',
	details: {
		summary:
			'Keeps strings in trie buckets and bursts full buckets into deeper character branches.',
		steps: [
			'Place strings in a bucket at the current prefix.',
			'When a bucket grows past its threshold, split by next character.',
			'Sort remaining small buckets and traverse trie edges in order.'
		],
		advantages: [
			'Small local buckets can improve cache behavior.',
			'Shared prefixes guide distribution.'
		],
		disadvantages: [
			'Needs bucket and trie memory.',
			'Performance depends on strings and threshold.'
		],
		funFacts: [
			'Burstsort starts with strings in small buckets and grows deeper trie branches only when a bucket fills.',
			'The demo sets the burst threshold to four strings so the split is visible with short sample inputs.',
			'Strings that end at a trie node are emitted before longer strings sharing the prefix. After bursting stops, each remaining small leaf bucket is sorted locally by insertion sort.'
		],
		javascript: implementationSource,
		codeLanguage: 'TypeScript',
		codeFilename: 'string-variants.ts'
	}
};
