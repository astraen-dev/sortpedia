import { sampleSort } from '../parallel-variants';
import { NumericTrace } from '../trace';

export default function sort(array: number[]): number[] {
	sampleSort(new NumericTrace(array, false));
	return array;
}
