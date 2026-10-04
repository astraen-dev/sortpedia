import type { SortEvent } from '../types';
import wasmUrl from './grail.wasm?url';

type GrailExports = {
	memory: WebAssembly.Memory;
	__heap_base: WebAssembly.Global;
	grail_sort: (array: number, length: number, log: number, capacity: number) => number;
	grail_sort_raw: (array: number, length: number) => void;
};

let exportsPromise: Promise<GrailExports> | undefined;

async function loadGrail() {
	exportsPromise ??= fetch(wasmUrl)
		.then((response) => {
			if (!response.ok) throw new Error(`GrailSort Wasm download failed (${response.status})`);
			return response.arrayBuffer();
		})
		.then(async (binary) => {
			const { instance } = await WebAssembly.instantiate(binary, {});
			return instance.exports as unknown as GrailExports;
		});
	return exportsPromise;
}

export async function grailSortRaw(array: number[]): Promise<number[]> {
	if (
		!array.every((value) => Number.isInteger(value) && value >= -2147483648 && value <= 2147483647)
	) {
		throw new Error('GrailSort requires signed 32-bit integers');
	}
	const wasm = await loadGrail();
	const length = array.length;
	const pointer = (Number(wasm.__heap_base.value) + 3) & ~3;
	const needed = pointer + length * 4;
	if (needed > wasm.memory.buffer.byteLength) {
		wasm.memory.grow(Math.ceil((needed - wasm.memory.buffer.byteLength) / 65536));
	}
	new Int32Array(wasm.memory.buffer, pointer, length).set(array);
	wasm.grail_sort_raw(pointer, length);
	const sorted = new Int32Array(wasm.memory.buffer, pointer, length);
	for (let index = 0; index < length; index++) array[index] = sorted[index];
	return array;
}

/** Runs Astrelin's original in-place GrailSort and replays its instrumented operations. */
export default async function* grailSort(array: number[]): AsyncGenerator<SortEvent> {
	if (
		!array.every((value) => Number.isInteger(value) && value >= -2147483648 && value <= 2147483647)
	) {
		throw new Error('GrailSort visualization requires signed 32-bit integers');
	}
	const wasm = await loadGrail();
	const length = array.length;
	const arrayPointer = (Number(wasm.__heap_base.value) + 3) & ~3;
	const logPointer = arrayPointer + length * 4;
	let capacity = Math.max(1024, Math.ceil(64 * length * Math.log2(length + 1)));
	let eventCount: number;
	for (;;) {
		const needed = logPointer + capacity * 12;
		if (needed > wasm.memory.buffer.byteLength) {
			wasm.memory.grow(Math.ceil((needed - wasm.memory.buffer.byteLength) / 65536));
		}
		new Int32Array(wasm.memory.buffer, arrayPointer, length).set(array);
		eventCount = wasm.grail_sort(arrayPointer, length, logPointer, capacity);
		if (eventCount <= capacity) break;
		capacity *= 2;
	}
	const sorted = Array.from(new Int32Array(wasm.memory.buffer, arrayPointer, length));
	const log = new Int32Array(wasm.memory.buffer, logPointer, eventCount * 3);
	for (let event = 0; event < eventCount; event++) {
		const type = log[event * 3];
		const left = log[event * 3 + 1];
		const right = log[event * 3 + 2];
		if (type === 0) {
			yield {
				type: 'compare',
				text: `Compare ${array[left]} and ${array[right]}`,
				highlights: { [left]: 'bg-vis-compare', [right]: 'bg-vis-compare' }
			};
		} else {
			array[left] = right;
			yield {
				type: 'write',
				text: `Move ${right} into index ${left}`,
				highlights: { [left]: 'bg-vis-write' },
				writes: { [left]: right }
			};
		}
	}
	if (array.some((value, index) => value !== sorted[index])) {
		throw new Error('GrailSort trace did not reproduce its sorted output');
	}
	yield {
		type: 'sorted',
		text: 'GrailSort complete',
		sorted: array.map((_, index) => index)
	};
}
