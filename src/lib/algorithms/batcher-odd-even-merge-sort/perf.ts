import { batcherOddEvenMergeSort } from '../parallel-variants';
import { NumericTrace } from '../trace';

export default function sort(array: number[]): number[] {
	batcherOddEvenMergeSort(new NumericTrace(array, false));
	return array;
}
