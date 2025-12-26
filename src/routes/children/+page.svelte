<script lang="ts">
    import type { PageData } from "./$types";

    let { data }: { data: PageData } = $props();
</script>

<h1 class="font-bold text-4xl my-4">List of Children</h1>

<div class="w-full border border-slate-300 rounded-sm shadow-md overflow-scroll">
    <table class="w-full divide-y divide-slate-300">
        <thead class="bg-slate-200 font-light text-sm text-slate-600 uppercase">
            <tr>
                <th class="p-4 text-start">Last name</th>
                <th class="p-4 text-start">First name</th>
                <th class="p-4 text-start">Hometown</th>
                <th class="p-4 text-start">Naughty or nice</th>
            </tr>
        </thead>
        <tbody class="w-full bg-white divide-y divide-slate-300 font-normal text-slate-950">
            {#each data.children as { id, lastName, firstName, hometown, isNice}}
                <tr>
                    <td class="p-4 font-semibold text-start text-blue-700">
                        <a class="hover:underline" href="/children/{id}">{lastName}</a>
                    </td>
                    <td class="p-4 font-semibold text-start text-blue-700">
                        <a class="hover:underline" href="/children/{id}">{firstName}</a>
                    </td>
                    <td class="p-4 text-start">{hometown}</td>
                    <td class="p-4 text-start">
                        {#if isNice}
                            <span class="inline px-2 py-1 rounded-lg bg-green-200 font-medium text-green-900">Nice</span>
                        {:else}
                            <span class="inline px-2 py-1 rounded-lg bg-red-200 font-medium text-red-900">Naughty</span>
                        {/if}
                    </td>
                </tr>
            {/each}
        </tbody>
    </table>
</div>