import { flashSort } from '../distribution-variants';
import { NumericTrace } from '../trace';

export default function sort(array: number[]): number[] {
	flashSort(new NumericTrace(array, false));
	return array;
}
