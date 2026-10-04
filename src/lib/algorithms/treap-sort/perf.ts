import { NumericTrace } from '../trace';
import { treapSort } from '../tree-variants';

export default function sort(array: number[]): number[] {
	treapSort(new NumericTrace(array, false));
	return array;
}
