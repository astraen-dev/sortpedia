import { bitonicSort } from '../parallel-variants';
import { NumericTrace } from '../trace';

export default function sort(array: number[]): number[] {
	bitonicSort(new NumericTrace(array, false));
	return array;
}
