import { NumericTrace } from '../trace';
import { skipListSort } from '../tree-variants';
import type { SortEvent } from '../types';

export default function* (array: number[]): Generator<SortEvent> {
	const trace = new NumericTrace(array);
	skipListSort(trace);
	trace.finish();
	yield* trace.events;
}
