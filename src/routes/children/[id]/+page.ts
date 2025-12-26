import type { PageLoad } from "./$types";
import type { Child } from "$lib/types";

export const load: PageLoad = async ({ fetch, params }) => {
    const res = await fetch(`http://localhost:8000/children/${params.id}`);
    const child: Child = await res.json();

    return { child };
}