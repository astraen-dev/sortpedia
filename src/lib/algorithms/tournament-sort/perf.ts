import { tournamentSort } from '../quick-heap-variants';
import { NumericTrace } from '../trace';

export default function sort(array: number[]): number[] {
	tournamentSort(new NumericTrace(array, false));
	return array;
}
