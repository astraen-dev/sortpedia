import { pigeonholeSort } from '../distribution-variants';
import { NumericTrace } from '../trace';

export default function sort(array: number[]): number[] {
	pigeonholeSort(new NumericTrace(array, false));
	return array;
}
