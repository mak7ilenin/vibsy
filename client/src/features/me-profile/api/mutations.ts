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

function mockDelay(ms = 500) {
    return new Promise((resolve) => setTimeout(resolve, ms));
}

export function usePatchProfile() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (payload: PatchProfileRequest) => {
            if (isMockMode) {
                await mockDelay();
                return;
            }

            await patchProfile(payload);
        },
        onSuccess: async () => {
            await queryClient.invalidateQueries({
                queryKey: ["me-profile"],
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
                await mockDelay();
                return;
            }

            await patchBio(payload);
        },
        onSuccess: async () => {
            await queryClient.invalidateQueries({
                queryKey: ["me-profile"],
            });

            toast.success("Profile updated");
        },
        onError: () => {
            toast.error("Could not update profile");
        },
    });
}