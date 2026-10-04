import type { StringSortEvent } from '../string-variants';
import { StringTrace, trieSort } from '../string-variants';

export default function* (values: string[]): Generator<StringSortEvent> {
	const trace = new StringTrace(values);
	trieSort(trace);
	yield* trace.events;
}
