import { NumericTrace } from '../trace';
import { treapSort } from '../tree-variants';
import type { SortEvent } from '../types';

export default function* (array: number[]): Generator<SortEvent> {
	const trace = new NumericTrace(array);
	treapSort(trace);
	trace.finish();
	yield* trace.events;
}
