import { randomizedQuickSort } from '../quick-heap-variants';
import { NumericTrace } from '../trace';
import type { SortEvent } from '../types';

export default function* (array: number[]): Generator<SortEvent> {
	const trace = new NumericTrace(array);
	randomizedQuickSort(trace);
	trace.finish();
	yield* trace.events;
}
