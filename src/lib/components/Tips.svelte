<script lang="ts">
import { getAQIInfo } from "$lib/aqi";
export let aqi: number;
$: info = getAQIInfo(aqi);
$: tips = (
aqi <= 50 ? ["Great time for outdoor activities.", "Open windows for ventilation."] :
aqi <= 100 ? ["Sensitive groups limit prolonged outdoor exertion.", "Check trends if planning to run."] :
aqi <= 150 ? ["Kids/elderly/respiratory: reduce outdoor exertion.", "Consider P2/N95 for long exposure."] :
aqi <= 200 ? ["Avoid outdoor exercise.", "Use purifier; keep windows closed."] :
aqi <= 300 ? ["Stay indoors except essentials.", "Use P2/N95 outside."] :
["Remain indoors; monitor advisories.", "Consider relocating if prolonged."]
);
</script>


<div class="rounded-3xl border border-black/10 dark:border-white/10 p-6 bg-white dark:bg-neutral-900 shadow-sm">
    <div class="flex items-center gap-2 text-sm mb-3">ℹ️ <span>Health Tips — <span class="font-semibold">{info.label}</span></span></div>
    <ul class="list-disc ml-5 text-sm text-neutral-700 dark:text-neutral-200 space-y-1">
        {#each tips as t, i (i)}
        <li>{t}</li>
        {/each}
    </ul>
</div>