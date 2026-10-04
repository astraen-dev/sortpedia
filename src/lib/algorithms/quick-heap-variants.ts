import type { NumericTrace } from './trace';
import type { GraphSnapshot } from './types';

export function randomizedQuickSort(trace: NumericTrace) {
	function partition(low: number, high: number) {
		const random = low + Math.floor(Math.random() * (high - low + 1));
		trace.note(`Choose random pivot ${trace.array[random]} at index ${random}`);
		trace.swap(random, high);
		const pivot = trace.array[high];
		let boundary = low;
		for (let index = low; index < high; index++) {
			if (trace.compareValues(index, high, trace.array[index], pivot) < 0) {
				trace.swap(index, boundary);
				boundary++;
			}
		}
		trace.swap(boundary, high);
		return boundary;
	}
	function sort(low: number, high: number) {
		while (low < high) {
			const pivot = partition(low, high);
			// Recurse on the smaller side to bound stack depth.
			if (pivot - low < high - pivot) {
				sort(low, pivot - 1);
				low = pivot + 1;
			} else {
				sort(pivot + 1, high);
				high = pivot - 1;
			}
		}
	}
	sort(0, trace.array.length - 1);
}

export function threeWayQuickSort(trace: NumericTrace) {
	function sort(low: number, high: number) {
		if (low >= high) return;
		const pivot = trace.array[low + Math.floor((high - low) / 2)];
		let less = low;
		let index = low;
		let greater = high;
		trace.note(`Partition ${low}–${high} around ${pivot}`);
		while (index <= greater) {
			const comparison = trace.compareValues(index, low, trace.array[index], pivot);
			if (comparison < 0) {
				trace.swap(less++, index++);
			} else if (comparison > 0) {
				trace.swap(index, greater--);
			} else {
				index++;
			}
		}
		sort(low, less - 1);
		sort(greater + 1, high);
	}
	sort(0, trace.array.length - 1);
}

export function dualPivotQuickSort(trace: NumericTrace) {
	function sort(low: number, high: number) {
		if (low >= high) return;
		if (trace.compare(low, high) > 0) trace.swap(low, high);
		const leftPivot = trace.array[low];
		const rightPivot = trace.array[high];
		let less = low + 1;
		let greater = high - 1;
		let index = less;
		trace.note(`Partition around pivots ${leftPivot} and ${rightPivot}`);
		while (index <= greater) {
			if (trace.compareValues(index, low, trace.array[index], leftPivot) < 0) {
				trace.swap(index, less);
				less++;
				index++;
			} else if (trace.compareValues(index, high, trace.array[index], rightPivot) > 0) {
				while (
					index < greater &&
					trace.compareValues(greater, high, trace.array[greater], rightPivot) > 0
				) {
					greater--;
				}
				trace.swap(index, greater);
				greater--;
				if (trace.compareValues(index, low, trace.array[index], leftPivot) < 0) {
					trace.swap(index, less);
					less++;
				}
				index++;
			} else {
				index++;
			}
		}
		less--;
		greater++;
		trace.swap(low, less);
		trace.swap(high, greater);
		sort(low, less - 1);
		if (leftPivot < rightPivot) sort(less + 1, greater - 1);
		sort(greater + 1, high);
	}
	sort(0, trace.array.length - 1);
}

/** Tournament leaves retain original positions to break ties consistently. */
export function tournamentSort(trace: NumericTrace) {
	const input = [...trace.array];
	const n = input.length;
	if (n < 2) return;
	let leafCount = 1;
	while (leafCount < n) leafCount *= 2;
	const tree = new Array<number>(leafCount * 2).fill(-1);
	function snapshot(): GraphSnapshot {
		const nodes: GraphSnapshot['nodes'] = [];
		const edges: GraphSnapshot['edges'] = [];
		const width = Math.max(360, leafCount * 74 + 60);
		for (let position = 1; position < tree.length; position++) {
			const winner = tree[position];
			if (winner < 0) continue;
			const depth = Math.floor(Math.log2(position));
			const slot = position - 2 ** depth;
			nodes.push({
				id: `match-${position}`,
				value: input[winner],
				label: position >= leafCount ? `#${winner}` : 'winner',
				x: ((slot + 0.5) * width) / 2 ** depth,
				y: 54 + depth * 82
			});
			if (position > 1 && tree[Math.floor(position / 2)] >= 0) {
				edges.push({ from: `match-${Math.floor(position / 2)}`, to: `match-${position}` });
			}
		}
		return {
			kind: 'tournament',
			nodes,
			edges,
			width,
			height: (Math.floor(Math.log2(leafCount)) + 1) * 82 + 72
		};
	}
	for (let index = 0; index < n; index++) tree[leafCount + index] = index;
	function winner(left: number, right: number) {
		if (left < 0) return right;
		if (right < 0) return left;
		trace.compareValues(left, right, input[left], input[right]);
		return input[left] <= input[right] ? left : right;
	}
	for (let node = leafCount - 1; node > 0; node--) {
		tree[node] = winner(tree[node * 2], tree[node * 2 + 1]);
	}
	trace.structure('Build the winner tree', snapshot, ['match-1']);
	for (let output = 0; output < n; output++) {
		const champion = tree[1];
		trace.focus(`Champion ${input[champion]} wins round ${output + 1}`, [
			'match-1',
			`match-${leafCount + champion}`
		]);
		trace.write(output, input[champion], `Champion ${input[champion]} wins round ${output + 1}`);
		let node = leafCount + champion;
		tree[node] = -1;
		while (node > 1) {
			node = Math.floor(node / 2);
			tree[node] = winner(tree[node * 2], tree[node * 2 + 1]);
		}
		trace.structure(`Replay tournament path after removing ${input[champion]}`, snapshot, [
			'match-1'
		]);
	}
}
