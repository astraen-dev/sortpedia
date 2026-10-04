import implementationSource from '../string-variants.ts?raw';
import type { AlgorithmInfo } from '../types';

export const data: AlgorithmInfo = {
	name: 'Triesort',
	mode: 'strings',
	group: 'Specialized',
	category: ['String', 'Tree'],
	complexity: {
		best: 'O(L + K log K)',
		average: 'O(L + K log K)',
		worst: 'O(L + K log K)',
		space: 'O(L)'
	},
	stable: true,
	adaptive: false,
	inPlace: false,
	description: 'Inserts strings into a character trie and emits them in lexicographic order.',
	id: 'trie-sort',
	details: {
		summary: 'Inserts strings into a character trie and emits them in lexicographic order.',
		steps: [
			'Insert each string character by character into a trie.',
			'Mark complete strings at terminal nodes.',
			'Visit terminal strings before child edges in code-point order.'
		],
		advantages: [
			'Shared prefixes occupy shared trie paths.',
			'Output preserves equal-string order.'
		],
		disadvantages: [
			'Trie nodes and edges use extra memory.',
			'Best suited to strings rather than numeric keys.'
		],
		funFacts: [
			'Words with a shared prefix reuse the same path through the trie rather than repeating those prefix nodes.',
			'A word that is a prefix of another comes first because the traversal emits terminal words before visiting child edges.',
			'Duplicate strings are kept together at one terminal trie node in their arrival order. Traversal follows Unicode code-point order, which can differ from a language-aware dictionary collation.'
		],
		javascript: implementationSource,
		codeLanguage: 'TypeScript',
		codeFilename: 'string-variants.ts'
	}
};
