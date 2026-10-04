import { suffixArrayInducedSort } from '$lib/algorithms/sa-is';
import type { StringSortEvent } from '$lib/algorithms/string-variants';
import { burstSort, StringTrace, trieSort } from '$lib/algorithms/string-variants';

type Request = { algorithm: string; values?: string[]; text?: string };
type Response = { events: StringSortEvent[]; sorted?: string[]; order?: number[]; error?: string };

self.onmessage = (message: MessageEvent<Request>) => {
	const { algorithm, values, text } = message.data;
	try {
		let response: Response;
		if (algorithm === 'sa-is') {
			const events: StringSortEvent[] = [];
			const order = suffixArrayInducedSort(text ?? '', events);
			response = { events, order };
		} else {
			const trace = new StringTrace([...(values ?? [])]);
			if (algorithm === 'trie-sort') trieSort(trace);
			else if (algorithm === 'burst-sort') burstSort(trace);
			else throw new Error(`Unknown string algorithm: ${algorithm}`);
			response = { events: trace.events, sorted: trace.values };
		}
		self.postMessage(response);
	} catch (error) {
		self.postMessage({
			events: [],
			error: error instanceof Error ? error.message : String(error)
		} as Response);
	}
};
