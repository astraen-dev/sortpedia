import { librarySort } from '../simple-variants';
import { NumericTrace } from '../trace';

export default function sort(array: number[]): number[] {
	librarySort(new NumericTrace(array, false));
	return array;
}
