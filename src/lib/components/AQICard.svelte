<script lang="ts">
    import { AQI_STEPS, getAQIInfo } from "$lib/aqi";
    export let aqi: number;
    export let city: string;
    export let updatedAt: string;

    $: info = getAQIInfo(aqi);
    $: updated = new Date(updatedAt).toLocaleString();
</script>


<div class="relative rounded-3xl border border-black/10 dark:border-white/10 p-6 shadow-sm bg-white dark:bg-neutral-900">
    <div class="flex items-start justify-between">
        <div>
            <div class="text-sm text-neutral-500 dark:text-neutral-400">Current AQI</div>
            <div class="mt-1 flex items-center gap-3">
                <span class={`inline-flex items-center justify-center rounded-2xl px-3 py-1 text-xs font-semibold ring-2 ${info.ring}`}>{info.label}</span>
                <span class={`text-sm font-medium ${info.text}`}>{city}</span>
            </div>
            <div class="mt-4 text-6xl font-bold tracking-tight">{aqi}</div>
            <div class="mt-2 text-xs text-neutral-500 dark:text-neutral-400">Updated {updated}</div>
        </div>
        <div class="flex flex-col items-end gap-3">
            <div class={`${info.color} h-20 w-20 rounded-2xl`}></div>
            <div class="text-xs text-neutral-500 dark:text-neutral-400 flex items-center gap-2">ℹ️ Based on US EPA AQI scale</div>
        </div>
    </div>
    <div class="mt-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {#each AQI_STEPS as s, idx (s.label)}
        <div class="flex items-center gap-2">
            <span class={`${s.color} h-2 w-6 rounded`}></span>
            <span class="text-xs text-neutral-600 dark:text-neutral-300">{s.label}</span>
        </div>
        {/each}
    </div>
</div>