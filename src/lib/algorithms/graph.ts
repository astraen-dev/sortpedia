import type { GraphSnapshot } from './types';

interface TreeAccess<T> {
	id: (node: T) => string;
	value: (node: T) => number;
	left: (node: T) => T | null;
	right: (node: T) => T | null;
	arrayIndex?: (node: T) => number | undefined;
	label?: (node: T) => string | undefined;
}

/** Lay out a binary tree by in-order position, preserving its real links. */
export function treeGraph<T>(
	root: T | null,
	access: TreeAccess<T>,
	kind: GraphSnapshot['kind'] = 'tree'
): GraphSnapshot {
	const nodes: GraphSnapshot['nodes'] = [];
	const edges: GraphSnapshot['edges'] = [];
	let order = 0;
	let deepest = 0;
	function visit(node: T | null, depth: number) {
		if (!node) return;
		const left = access.left(node);
		const right = access.right(node);
		if (left) edges.push({ from: access.id(node), to: access.id(left), label: 'L' });
		if (right) edges.push({ from: access.id(node), to: access.id(right), label: 'R' });
		visit(left, depth + 1);
		const x = 56 + order++ * 76;
		const y = 56 + depth * 88;
		deepest = Math.max(deepest, depth);
		nodes.push({
			id: access.id(node),
			value: access.value(node),
			x,
			y,
			arrayIndex: access.arrayIndex?.(node),
			label: access.label?.(node)
		});
		visit(right, depth + 1);
	}
	visit(root, 0);
	return {
		kind,
		nodes,
		edges,
		width: Math.max(360, order * 76 + 56),
		height: Math.max(190, (deepest + 1) * 88 + 56)
	};
}

/** Draw array-backed parent/child relationships for a binary heap. */
export function heapGraph(values: number[], activeSize = values.length): GraphSnapshot {
	const size = Math.min(values.length, Math.max(0, activeSize));
	const deepest = size > 0 ? Math.floor(Math.log2(size)) : 0;
	const width = Math.max(360, 2 ** deepest * 68 + 64);
	const nodes: GraphSnapshot['nodes'] = [];
	const edges: GraphSnapshot['edges'] = [];
	for (let index = 0; index < size; index++) {
		const depth = Math.floor(Math.log2(index + 1));
		const first = 2 ** depth - 1;
		const position = index - first;
		nodes.push({
			id: `heap-${index}`,
			value: values[index],
			arrayIndex: index,
			x: ((position + 0.5) * width) / 2 ** depth,
			y: 54 + depth * 86,
			label: `${index}`
		});
		if (index > 0) edges.push({ from: `heap-${Math.floor((index - 1) / 2)}`, to: `heap-${index}` });
	}
	return { kind: 'heap', nodes, edges, width, height: Math.max(190, (deepest + 1) * 86 + 60) };
}

interface LeonardoNode {
	index: number;
	order: number;
}

/** Expand Smoothsort's actual Leonardo-heap forest from its bitset state. */
export function leonardoForestGraph(
	values: number[],
	head: number,
	mask: bigint,
	shift: number,
	leonardo: number[]
): GraphSnapshot {
	const roots: LeonardoNode[] = [];
	let cursor = head;
	let bits = mask;
	let order = shift;
	while (bits > 0n && cursor >= 0) {
		if ((bits & 1n) !== 0n) {
			roots.push({ index: cursor, order });
			cursor -= leonardo[order] ?? 1;
		}
		bits >>= 1n;
		order++;
	}
	const nodes: GraphSnapshot['nodes'] = [];
	const edges: GraphSnapshot['edges'] = [];
	let offset = 0;
	let height = 190;
	for (const root of roots.reverse()) {
		const graph = treeGraph<LeonardoNode>(
			root,
			{
				id: (node) => `leo-${node.index}`,
				value: (node) => values[node.index],
				left: (node) =>
					node.order >= 2
						? { index: node.index - 1 - leonardo[node.order - 2], order: node.order - 1 }
						: null,
				right: (node) =>
					node.order >= 2 ? { index: node.index - 1, order: node.order - 2 } : null,
				arrayIndex: (node) => node.index,
				label: (node) => `L${node.order}`
			},
			'forest'
		);
		for (const node of graph.nodes) nodes.push({ ...node, x: node.x + offset });
		edges.push(...graph.edges);
		offset += graph.width + 24;
		height = Math.max(height, graph.height);
	}
	return { kind: 'forest', nodes, edges, width: Math.max(360, offset), height };
}
