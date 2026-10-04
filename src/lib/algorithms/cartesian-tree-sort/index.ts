import { NumericTrace } from '../trace';
import { cartesianTreeSort } from '../tree-variants';
import type { SortEvent } from '../types';

export default function* (array: number[]): Generator<SortEvent> {
	const trace = new NumericTrace(array);
	cartesianTreeSort(trace);
	trace.finish();
	yield* trace.events;
}
