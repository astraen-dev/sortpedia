import { NumericTrace } from '../trace';
import { splaySort } from '../tree-variants';
import type { SortEvent } from '../types';

export default function* (array: number[]): Generator<SortEvent> {
	const trace = new NumericTrace(array);
	splaySort(trace);
	trace.finish();
	yield* trace.events;
}
