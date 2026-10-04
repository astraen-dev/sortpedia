import { spreadSort } from '../distribution-variants';
import { NumericTrace } from '../trace';

export default function sort(array: number[]): number[] {
	spreadSort(new NumericTrace(array, false));
	return array;
}
