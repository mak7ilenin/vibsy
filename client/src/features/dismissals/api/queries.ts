import { useMutation, useQueryClient } from "@tanstack/react-query";

import { dismissUser } from "./dismissals-api";

export function useDismissUser() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: dismissUser,
        onSuccess: async () => {
            await queryClient.invalidateQueries({
                queryKey: ["recommendations"],
            });
        },
    });
}
