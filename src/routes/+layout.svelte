<script lang="ts">
	import "../app.css";
	import { onMount } from "svelte";
	let dark = false;

	function toggleTheme() {
		dark = !dark;
		if (typeof document !== "undefined") {
			document.documentElement.classList.toggle("dark", dark);
		}
	}

	onMount(() => {
		const prefersDark = globalThis.matchMedia?.("(prefers-color-scheme: dark)")?.matches ?? false;
		document.documentElement.classList.toggle("dark", prefersDark);
		dark = prefersDark;
	});
</script>


<svelte:head>
	<link rel="icon" href="/favicon.svg" />
</svelte:head>


<div class="min-h-dvh bg-neutral-50 dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100">
	<header class="sticky top-0 z-20 backdrop-blur bg-white/70 dark:bg-neutral-900/70 border-b border-black/5 dark:border-white/5">
		<div class="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
			<div class="flex items-center gap-2 font-semibold">
				<span class="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-500 text-white">AQ</span>
				<span class="tracking-tight">AirCheck</span>
			</div>
			<nav class="hidden md:flex items-center gap-6 text-sm text-neutral-600 dark:text-neutral-300">
				<a class="hover:text-emerald-600" href="/">Home</a>
				<a class="hover:text-emerald-600" href="#map">Map</a>
				<a class="hover:text-emerald-600" href="#about">About</a>
				<a class="hover:text-emerald-600" href="#contact">Contact</a>
			</nav>
			<button on:click={toggleTheme} class="inline-flex items-center gap-2 rounded-xl border px-3 py-1.5 text-sm shadow-sm hover:shadow transition-all dark:border-white/10">
				{#if dark}<span>☀️</span><span class="hidden sm:inline">Light</span>{:else}<span>🌙</span><span class="hidden sm:inline">Dark</span>{/if}
				<span class="hidden sm:inline"> mode</span>
			</button>
		</div>
	</header>

	<slot />

	<footer class="max-w-6xl mx-auto px-4 pt-8 pb-16 text-sm text-neutral-500 dark:text-neutral-400">
		<div class="flex flex-wrap items-center justify-between gap-3">
			<div>
				Data provided by <a class="underline hover:text-emerald-600" href="https://openaq.org" target="_blank" rel="noreferrer">OpenAQ</a>
			</div>
			<div class="flex items-center gap-4">
				<a href="#about" class="hover:text-emerald-600">About</a>
				<a href="#contact" class="hover:text-emerald-600">Contact</a>
				<span class="opacity-70">© {new Date().getFullYear()} AirCheck</span>
			</div>
		</div>
	</footer>
</div>