import { parallelMergeSort } from '../merge-variants';
import { NumericTrace } from '../trace';

export default function sort(array: number[]): number[] {
	parallelMergeSort(new NumericTrace(array, false));
	return array;
}
