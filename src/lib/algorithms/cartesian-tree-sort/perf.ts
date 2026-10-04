import { NumericTrace } from '../trace';
import { cartesianTreeSort } from '../tree-variants';

export default function sort(array: number[]): number[] {
	cartesianTreeSort(new NumericTrace(array, false));
	return array;
}
