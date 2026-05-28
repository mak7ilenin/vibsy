import { useMutation, useQueryClient } from "@tanstack/react-query";

import { isMockMode } from "@/shared/config/env";

import { dismissUser } from "./dismissals-api";
import { dismissMockUser } from "./mock";

export function useDismissUser() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (dismissedId: number) => {
            if (isMockMode) {
                return Promise.resolve(dismissMockUser(dismissedId));
            }

            return dismissUser(dismissedId);
        },
        onSuccess: async () => {
            await queryClient.invalidateQueries({
                queryKey: ["recommendations"],
            });
        },
    });
}