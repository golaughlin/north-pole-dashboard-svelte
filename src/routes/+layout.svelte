<script lang="ts">
	import './layout.css';
	import favicon from '$lib/assets/favicon.svg';

	let { children } = $props();
</script>

<svelte:head><link rel="icon" href={favicon} /></svelte:head>

<div class="min-w-screen min-h-screen bg-slate-50 flex flex-col items-stretch justify-stretch">
	<header class="flex-none bg-red-900 text-red-50 border-b border-b-red-950">
		<div class="flex items-center justify-start px-2 py-2 gap-x-8 w-full xl:w-7xl xl:mx-auto xl:px-0">
			<div class="flex-none flex items-center justify-start font-semibold text-lg">
				<span>NorthPoleApp</span>
			</div>
			<nav class="grow">
				<ul class="flex items-center justify-start gap-x-4">
					<li class="font-medium hover:underline"><a href="/">Home</a></li>
					<li class="font-medium hover:underline"><a href="/children">Children</a></li>
				</ul>
			</nav>
		</div>
	</header>
	<main class="grow w-screen px-2 py-2 xl:w-7xl xl:mx-auto xl:px-0">
		{@render children()}
	</main>
	<footer class="flex-none w-screen mx-2 py-2 border-t border-t-slate-400 xl:w-7xl xl:mx-auto">
		<p class="text-sm text-slate-700 font-light">Created by Gage O'Laughlin</p>
	</footer>
</div>