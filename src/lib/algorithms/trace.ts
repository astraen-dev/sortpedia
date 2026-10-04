import type { GraphSnapshot, SortEvent } from './types';

/** Records the same value changes that the visualizer later replays. */
export class NumericTrace {
	readonly events: SortEvent[] = [];

	constructor(
		readonly array: number[],
		private readonly record = true
	) {}

	get recording() {
		return this.record;
	}

	compare(left: number, right: number, text?: string) {
		if (this.record)
			this.events.push({
				type: 'compare',
				text: text ?? `Compare indices ${left} and ${right}`,
				highlights: { [left]: 'bg-vis-compare', [right]: 'bg-vis-compare' }
			});
		return this.array[left] - this.array[right];
	}

	compareValues(left: number, right: number, leftValue: number, rightValue: number) {
		if (this.record)
			this.events.push({
				type: 'compare',
				text: `Compare ${leftValue} and ${rightValue}`,
				highlights: { [left]: 'bg-vis-compare', [right]: 'bg-vis-compare' }
			});
		return leftValue - rightValue;
	}

	swap(left: number, right: number, text?: string) {
		if (left === right) return;
		[this.array[left], this.array[right]] = [this.array[right], this.array[left]];
		if (this.record)
			this.events.push({
				type: 'swap',
				text: text ?? `Swap indices ${left} and ${right}`,
				highlights: { [left]: 'bg-vis-swap', [right]: 'bg-vis-swap' },
				writes: { [left]: this.array[left], [right]: this.array[right] }
			});
	}

	write(index: number, value: number, text?: string) {
		this.array[index] = value;
		if (this.record)
			this.events.push({
				type: 'write',
				text: text ?? `Write ${value} at index ${index}`,
				highlights: { [index]: 'bg-vis-write' },
				writes: { [index]: value }
			});
	}

	note(text: string, highlights?: Record<number, string>) {
		if (this.record) this.events.push({ type: 'step', text, highlights });
	}

	structure(text: string, build: () => GraphSnapshot, focus: string[] = []) {
		if (this.record)
			this.events.push({ type: 'structure', text, graph: build(), graphFocus: focus });
	}

	focus(text: string, ids: string[]) {
		if (this.record) this.events.push({ type: 'focus', text, graphFocus: ids });
	}

	finish(text = 'Array sorted') {
		if (this.record)
			this.events.push({
				type: 'sorted',
				text,
				sorted: this.array.map((_, index) => index),
				graphFocus: []
			});
	}
}
