<script lang="ts">
    import type { PageProps } from "./$types";

    let { data }: PageProps = $props();
</script>

<h1 class="font-bold text-4xl my-4">{data.child.firstName} {data.child.lastName}</h1>

<dl class="flex flex-col items-stretch justify-start gap-4 mb-4 md:flex-row">
    <div class="grow flex flex-col items-start justify-stretch gap-2 p-2 bg-white border border-slate-300 rounded-sm shadow-sm">
        <dt class="font-light text-sm text-slate-700 uppercase">Date of birth</dt>
        <dd class="font-semibold text-lg text-slate-950">{data.child.dateOfBirth}</dd>
    </div>
    <div class="grow flex flex-col items-start justify-stretch gap-2 p-2 bg-white border border-slate-300 rounded-sm shadow-sm">
        <dt class="font-light text-sm text-slate-700 uppercase">Hometown</dt>
        <dd class="font-semibold text-lg text-slate-950">{data.child.hometown}</dd>
    </div>
    <div class="grow flex flex-col items-start justify-stretch gap-2 p-2 bg-white border border-slate-300 rounded-sm shadow-sm">
        <dt class="font-light text-sm text-slate-700 uppercase">Naughty or nice?</dt>
        <dd class="font-semibold text-lg text-slate-950">
            {#if data.child.isNice}
                <span class="text-green-600">Nice</span>
            {:else}
                <span class="text-red-600">Naughty</span>
            {/if}
        </dd>
    </div>
</dl>

<a class="inline-block px-4 py-2 bg-green-800 rounded-sm font-semibold text-lg text-green-50 hover:bg-green-700 active:bg-green-900" 
    href="/children" 
    role="button"
>Return to List</a>