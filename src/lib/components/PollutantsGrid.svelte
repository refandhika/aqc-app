<script lang="ts">
    import type { Pollutant } from "$lib/aqi";
    export let pollutants: Pollutant[] = [];
</script>


<div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
    {#each pollutants as p (p.key)}
    <div class="rounded-2xl border border-black/10 dark:border-white/10 p-4 bg-white dark:bg-neutral-900 shadow-sm">
        <div class="flex items-center justify-between">
            <div class="text-sm font-medium text-neutral-700 dark:text-neutral-200">{p.label}</div>
            <span class="text-neutral-400">🌿</span>
        </div>
        <div class="mt-3 text-2xl font-semibold">{p.value}<span class="ml-1 text-xs font-normal text-neutral-500">{p.unit}</span></div>
        <div class="mt-2 h-1.5 w-full rounded-full bg-neutral-100 dark:bg-white/10">
            <div class="h-1.5 rounded-full bg-emerald-500" style={`width: ${Math.min(100, (p.value / 150) * 100)}%`}></div>
        </div>
    </div>
    {/each}
</div>