import { bucketSort } from '../distribution-variants';
import { NumericTrace } from '../trace';
import type { SortEvent } from '../types';

export default function* (array: number[]): Generator<SortEvent> {
	const trace = new NumericTrace(array);
	bucketSort(trace);
	trace.finish();
	yield* trace.events;
}
