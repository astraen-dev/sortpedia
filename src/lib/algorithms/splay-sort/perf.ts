import { NumericTrace } from '../trace';
import { splaySort } from '../tree-variants';

export default function sort(array: number[]): number[] {
	splaySort(new NumericTrace(array, false));
	return array;
}
