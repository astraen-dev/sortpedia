import { randomizedShellSort } from '../simple-variants';
import { NumericTrace } from '../trace';

export default function sort(array: number[]): number[] {
	randomizedShellSort(new NumericTrace(array, false));
	return array;
}
