<script lang="ts">
import { onDestroy } from 'svelte';
import type { StringSortEvent } from '$lib/algorithms/string-variants';

type Props = { algorithm: string; compact?: boolean };
let { algorithm, compact = false }: Props = $props();

let input = $state('pear, apple, peach, apricot, banana, apple');
let suffixInput = $state('banana');
let items = $state<string[]>([]);
let order = $state<number[]>([]);
let events = $state<StringSortEvent[]>([]);
let stepIndex = $state(0);
let message = $state('Enter data, then run the algorithm.');
let activeIndex = $state<number | undefined>(undefined);
let playing = $state(false);
let busy = $state(false);
let error = $state('');
let worker: Worker | undefined;
let timer: ReturnType<typeof setTimeout> | undefined;
let requestId = 0;

let isSuffix = $derived(algorithm === 'sa-is');
let characters = $derived(Array.from(suffixInput));

function stop() {
	playing = false;
	if (timer) clearTimeout(timer);
	timer = undefined;
}

function initialValues() {
	return input
		.split(',')
		.map((value) => value.trim())
		.filter(Boolean)
		.slice(0, 40);
}

function reset() {
	requestId++;
	stop();
	worker?.terminate();
	worker = undefined;
	busy = false;
	events = [];
	stepIndex = 0;
	activeIndex = undefined;
	items = initialValues();
	order = Array.from({ length: characters.length }, (_, index) => index);
	message = 'Enter data, then run the algorithm.';
	error = '';
}

$effect(() => {
	algorithm;
	reset();
});

function apply(event: StringSortEvent) {
	for (const [index, value] of Object.entries(event.writes ?? {})) {
		items[Number(index)] = value;
	}
	if (event.suffixOrder) order = event.suffixOrder;
	activeIndex = event.highlight;
	message = event.text;
}

function advance() {
	if (stepIndex >= events.length) {
		stop();
		return;
	}
	apply(events[stepIndex]);
	stepIndex++;
	if (stepIndex >= events.length) stop();
}

function play() {
	if (stepIndex >= events.length || playing) return;
	playing = true;
	const tick = () => {
		if (!playing) return;
		advance();
		if (playing) timer = setTimeout(tick, 180);
	};
	timer = setTimeout(tick, 180);
}

function back() {
	stop();
	const target = Math.max(0, stepIndex - 1);
	items = initialValues();
	order = Array.from({ length: characters.length }, (_, index) => index);
	activeIndex = undefined;
	message = 'Ready to sort';
	stepIndex = 0;
	for (let index = 0; index < target; index++) {
		apply(events[index]);
		stepIndex++;
	}
}

async function run() {
	reset();
	const currentRequest = requestId;
	if (isSuffix && characters.length > 80) {
		error = 'Suffix input is limited to 80 characters.';
		return;
	}
	if (!isSuffix && items.length < 2) {
		error = 'Enter at least two comma-separated strings.';
		return;
	}
	busy = true;
	message = 'Building trace in worker…';
	try {
		const WorkerModule = await import('$lib/logic/string.worker?worker');
		if (currentRequest !== requestId) return;
		worker = new WorkerModule.default();
		worker.onerror = () => {
			if (currentRequest !== requestId) return;
			busy = false;
			error = 'String worker failed.';
		};
		worker.onmessage = (event: MessageEvent<{ events: StringSortEvent[]; error?: string }>) => {
			if (currentRequest !== requestId) return;
			worker?.terminate();
			worker = undefined;
			busy = false;
			if (event.data.error) {
				error = event.data.error;
				return;
			}
			events = event.data.events;
			message = `${events.length} steps ready`;
			play();
		};
		worker.postMessage({ algorithm, values: [...items], text: suffixInput });
	} catch (failure) {
		if (currentRequest !== requestId) return;
		busy = false;
		error = failure instanceof Error ? failure.message : String(failure);
	}
}

onDestroy(() => {
	requestId++;
	stop();
	worker?.terminate();
});
</script>

<section class="rounded-xl border border-surface-200 bg-surface-50 p-5 shadow-sm">
	<div class="flex flex-col gap-3">
		<label class="text-sm font-semibold text-surface-900" for="string-input-{algorithm}">
			{isSuffix ? 'Text for suffix array' : 'Comma-separated strings'}
		</label>
		{#if isSuffix}
			<input id="string-input-{algorithm}" class="rounded-md border border-surface-200 bg-white p-2" bind:value={suffixInput} />
		{:else}
			<input id="string-input-{algorithm}" class="rounded-md border border-surface-200 bg-white p-2" bind:value={input} />
		{/if}
		<div class="flex flex-wrap gap-2">
			<button class="rounded-md bg-primary px-4 py-2 font-medium text-white" onclick={run} disabled={busy}>Run</button>
			<button class="rounded-md border border-surface-200 px-4 py-2" onclick={() => (playing ? stop() : play())} disabled={busy || events.length === 0}>{playing ? 'Pause' : 'Play'}</button>
			<button class="rounded-md border border-surface-200 px-4 py-2" onclick={back} disabled={busy || stepIndex === 0}>Back</button>
			<button class="rounded-md border border-surface-200 px-4 py-2" onclick={() => { stop(); advance(); }} disabled={busy || stepIndex >= events.length}>Step</button>
			<button class="rounded-md border border-surface-200 px-4 py-2" onclick={reset}>Reset</button>
		</div>
		<p class="text-sm text-surface-800" aria-live="polite">{message} {events.length ? `(${stepIndex}/${events.length})` : ''}</p>
		{#if error}<p class="text-sm text-red-700" role="alert">{error}</p>{/if}
	</div>
	{#if isSuffix}
		<ol class="mt-4 grid gap-2 {compact ? '' : 'md:grid-cols-2'}">
			{#each order as start, index (index)}
				<li class="rounded-md border border-surface-200 bg-white p-2 font-mono text-sm">
					<span class="mr-2 text-surface-800">{start}</span>{characters.slice(start).join('')}
				</li>
			{/each}
		</ol>
	{:else}
		<ol class="mt-4 flex flex-wrap gap-2">
			{#each items as value, index (index)}
				<li class="rounded-md border px-3 py-2 font-mono text-sm {index === activeIndex ? 'border-primary bg-primary/10' : 'border-surface-200 bg-white'}">{value}</li>
			{/each}
		</ol>
	{/if}
</section>
