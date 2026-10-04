import { threeWayQuickSort } from '../quick-heap-variants';
import { NumericTrace } from '../trace';

export default function sort(array: number[]): number[] {
	threeWayQuickSort(new NumericTrace(array, false));
	return array;
}
