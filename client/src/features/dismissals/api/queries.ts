import { useMutation, useQueryClient } from "@tanstack/react-query";

import { isMockMode } from "@/shared/config/env";

import { dismissUser } from "./dismissals-api";

export function useDismissUser() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (dismissedId: number) =>
            isMockMode ? Promise.resolve(void dismissedId) : dismissUser(dismissedId),
        onSuccess: async () => {
            await queryClient.invalidateQueries({
                queryKey: ["recommendations"],
            });
        },
    });
}
