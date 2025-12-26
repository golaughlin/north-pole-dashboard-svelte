import type { PageLoad } from "./$types";
import type { Child } from "$lib/types";


export const load: PageLoad = async ({ fetch }) => {
    const res = await fetch("http://localhost:8000/children");
    const fetchedChildren = await res.json();

    return {
        children: fetchedChildren.map((child: Child) => ({
            id: child.id,
            firstName: child.firstName,
            lastName: child.lastName,
            hometown: child.hometown,
            isNice: child.isNice,
        }))
    };
}