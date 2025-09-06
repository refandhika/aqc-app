<script lang="ts">
    import { AQI_STEPS, getAQIInfo, type AQIData, type Pollutant, MOCK_DATA } from "$lib/aqi";
    import AQICard from "$lib/components/AQICard.svelte";
    import PollutantsGrid from "$lib/components/PollutantsGrid.svelte";
    import Tips from "$lib/components/Tips.svelte";
    import TrendPlaceholder from "$lib/components/TrendPlaceholder.svelte";

    let loading = false;
    let q = "";
    let data: AQIData = MOCK_DATA; // placeholder data

    async function handleSearch() {
        loading = true;
        // Placeholder: simply mutate the mock to look different per query
        const seed = (q?.length || 3) * 7;
        const aqi = Math.min(400, Math.max(5, data.aqi + ((seed % 50) - 25)));
        const pollutants: Pollutant[] = data.pollutants.map((p, idx) => ({
            ...p,
            value: Math.max(1, p.value + ((seed % (idx + 7)) - (idx + 3))),
        }));
        data = {
            ...data,
            city: q ? q : data.city,
            updatedAt: new Date().toISOString(),
            aqi,
            pollutants,
            trend24h: data.trend24h.map((d, i) => ({ t: d.t, aqi: Math.max(10, d.aqi + ((seed % (i + 13)) - 6)) })),
        };
        loading = false;
    }
</script>


<main class="max-w-6xl mx-auto px-4 py-8 space-y-8">
<!-- Hero/Search -->
<section class="text-center space-y-6">
    <h1 class="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight">Check Air Quality Near You</h1>
    <p class="text-neutral-600 dark:text-neutral-300 max-w-2xl mx-auto">Real-time AQI, pollutant breakdowns, maps, and health tips in a clean dashboard.</p>

    <div class="w-full max-w-2xl mx-auto">
        <div class="flex items-center gap-2 bg-white dark:bg-neutral-900 rounded-2xl border border-black/10 dark:border-white/10 p-2 shadow-sm">
            <span class="mx-2 text-neutral-500">🔎</span>
            <input bind:value={q} placeholder="Enter city / location (e.g. Jakarta, Bandung)" class="flex-1 bg-transparent outline-none text-neutral-800 dark:text-neutral-100 placeholder:text-neutral-400" />
            <button on:click={handleSearch} disabled={loading}
            class={`rounded-xl px-4 py-2 text-sm font-medium shadow-sm transition-all ${loading ? 'bg-neutral-300 text-neutral-500' : 'bg-emerald-500 text-white hover:brightness-110'}`}>
            {#if loading}Searching…{:else}Search{/if}
            </button>
        </div>
        <div class="flex items-center gap-2 mt-2 text-xs text-neutral-500 dark:text-neutral-400">
            <span>📍</span>
            <button class="underline underline-offset-2 hover:text-emerald-600" on:click={() => { q = "My Location"; handleSearch(); }}>Use my location</button>
        </div>
    </div>
</section>

<!-- AQI Card -->
{#if data}
<section class="grid gap-6">
    <AQICard aqi={data.aqi} city={data.city} updatedAt={data.updatedAt} />
    <PollutantsGrid pollutants={data.pollutants} />
</section>
{/if}

<!-- Map placeholder -->
<section id="map" class="rounded-3xl border border-black/10 dark:border-white/10 p-0 overflow-hidden bg-gradient-to-br from-emerald-50 to-sky-50 dark:from-neutral-800 dark:to-neutral-900 shadow-sm">
    <div class="flex items-center justify-between px-4 py-3">
        <div class="text-sm text-neutral-600 dark:text-neutral-300 flex items-center gap-2">🗺️ Monitoring Map (placeholder)</div>
        <button class="text-xs rounded-lg px-2 py-1 border border-black/10 dark:border-white/10 hover:bg-black/5 dark:hover:bg-white/5">Use my location</button>
    </div>
    <div class="h-[360px] relative grid place-items-center text-neutral-400">
        <div class="text-center">
            <div class="text-xl font-medium">Map goes here</div>
            <div class="text-sm">Heatmap overlay • Station pins • Click for details</div>
        </div>
    </div>
</section>

<!-- Trend & Tips -->
{#if data}
<section class="grid md:grid-cols-2 gap-6">
    <TrendPlaceholder values={data.trend24h} />
    <Tips aqi={data.aqi} />
</section>
{/if}
</main>

