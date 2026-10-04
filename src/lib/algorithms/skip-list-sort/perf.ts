import { NumericTrace } from '../trace';
import { skipListSort } from '../tree-variants';

export default function sort(array: number[]): number[] {
	skipListSort(new NumericTrace(array, false));
	return array;
}
