import { distributedBucketSort } from '../distribution-variants';
import { NumericTrace } from '../trace';

export default function sort(array: number[]): number[] {
	distributedBucketSort(new NumericTrace(array, false));
	return array;
}
