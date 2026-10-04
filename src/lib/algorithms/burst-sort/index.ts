import type { StringSortEvent } from '../string-variants';
import { burstSort, StringTrace } from '../string-variants';

export default function* (values: string[]): Generator<StringSortEvent> {
	const trace = new StringTrace(values);
	burstSort(trace);
	yield* trace.events;
}
