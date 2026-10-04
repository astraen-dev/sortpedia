import { suffixArrayInducedSort } from '../sa-is';
import type { StringSortEvent } from '../string-variants';

export default function* (text: string): Generator<StringSortEvent, number[]> {
	const events: StringSortEvent[] = [];
	const order = suffixArrayInducedSort(text, events);
	yield* events;
	return order;
}
