import type { LoaderFunctionArgs } from "react-router";
import type { ApiResponse } from "@splinehq/types";

export async function workspaceLoader({ params }: LoaderFunctionArgs) {
    const response = await fetch(`/api/v1/workspaces/${params.workspaceId}`, {
        credentials: "include",
    });

    if (response.status === 401) {
        throw new Response("Unauthorized", { status: 401 });
    }

    if (!response.ok) {
        throw new Response("Failed to fetch workspace", { status: response.status });
    }

    let result: ApiResponse<any> = await response.json();

    if (!result.success) {
        // weird that this could happen if i forget an edge case so it didn't fall into response.ok
        throw new Response(`Failed to fetch workspace: ${result.error!.code}`, {
            status: 500,
            statusText: result.error!.message || "",
        });
    }

    return result;
}
