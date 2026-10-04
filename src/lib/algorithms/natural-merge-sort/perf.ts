import { naturalMergeSort } from '../merge-variants';
import { NumericTrace } from '../trace';

export default function sort(array: number[]): number[] {
	naturalMergeSort(new NumericTrace(array, false));
	return array;
}
