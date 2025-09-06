<script lang="ts">
export let values: { t: string; aqi: number }[] = [];

const W = 560, H = 220, P = 16;
$: max = Math.max(...values.map(v => v.aqi), 1);
$: min = Math.min(...values.map(v => v.aqi), 0);
$: xs = values.map((_, i) => P + (i * (W - 2*P)) / Math.max(values.length - 1, 1));
$: ys = values.map(v => H - P - ((v.aqi - min) / Math.max(max - min, 1)) * (H - 2*P));
$: d = xs.map((x, i) => `${i === 0 ? 'M' : 'L'}${x},${ys[i]}`).join(' ');
</script>


<div class="rounded-3xl border border-black/10 dark:border-white/10 p-4 bg-white dark:bg-neutral-900 shadow-sm">
    <div class="flex items-center justify-between mb-3">
        <div class="text-sm text-neutral-600 dark:text-neutral-300">Last 24 Hours AQI (placeholder)</div>
    </div>
    <div class="h-56">
        <svg viewBox={`0 0 ${W} ${H}`} class="w-full h-full">
            <g opacity="0.2">
                <line x1="0" y1={H-P} x2={W} y2={H-P} stroke="currentColor" />
                <line x1="0" y1={P} x2={W} y2={P} stroke="currentColor" />
            </g>
            <path d={d} fill="none" stroke="currentColor" stroke-width="2" />
        </svg>
    </div>
</div>