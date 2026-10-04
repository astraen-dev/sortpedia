import { inPlaceMergeSort } from '../merge-variants';
import { NumericTrace } from '../trace';

export default function sort(array: number[]): number[] {
	inPlaceMergeSort(new NumericTrace(array, false));
	return array;
}
