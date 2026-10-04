import { bucketSort } from '../distribution-variants';
import { NumericTrace } from '../trace';

export default function sort(array: number[]): number[] {
	bucketSort(new NumericTrace(array, false));
	return array;
}
