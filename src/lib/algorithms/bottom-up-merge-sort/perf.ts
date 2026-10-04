import { bottomUpMergeSort } from '../merge-variants';
import { NumericTrace } from '../trace';

export default function sort(array: number[]): number[] {
	bottomUpMergeSort(new NumericTrace(array, false));
	return array;
}
