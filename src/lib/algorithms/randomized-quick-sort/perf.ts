import { randomizedQuickSort } from '../quick-heap-variants';
import { NumericTrace } from '../trace';

export default function sort(array: number[]): number[] {
	randomizedQuickSort(new NumericTrace(array, false));
	return array;
}
