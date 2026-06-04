import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import {
    patchBio,
    patchProfile,
} from "@/entities/profile/api";
import type {
    PatchBioRequest,
    PatchProfileRequest,
} from "@/entities/profile/model/dto";
import { isMockMode } from "@/shared/config/env";

import { myProfileQueryKey } from "./queries";

export function usePatchProfile() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (payload: PatchProfileRequest) => {
            if (isMockMode) {
                return null;
            }

            return patchProfile(payload);
        },
        onSuccess: async () => {
            await queryClient.invalidateQueries({
                queryKey: myProfileQueryKey,
            });

            toast.success("Profile updated");
        },
        onError: () => {
            toast.error("Could not update profile");
        },
    });
}

export function usePatchBio() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (payload: PatchBioRequest) => {
            if (isMockMode) {
                return null;
            }

            return patchBio(payload);
        },
        onSuccess: async () => {
            await queryClient.invalidateQueries({
                queryKey: myProfileQueryKey,
            });

            toast.success("Profile updated");
        },
        onError: () => {
            toast.error("Could not update profile");
        },
    });
}
