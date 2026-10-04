import { spreadSort } from '../distribution-variants';
import { NumericTrace } from '../trace';
import type { SortEvent } from '../types';

export default function* (array: number[]): Generator<SortEvent> {
	const trace = new NumericTrace(array);
	spreadSort(trace);
	trace.finish();
	yield* trace.events;
}
