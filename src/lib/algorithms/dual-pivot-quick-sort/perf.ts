import { dualPivotQuickSort } from '../quick-heap-variants';
import { NumericTrace } from '../trace';

export default function sort(array: number[]): number[] {
	dualPivotQuickSort(new NumericTrace(array, false));
	return array;
}
