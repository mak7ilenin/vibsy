import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import {
    getMyBio,
    getMyProfile,
    patchBio,
    patchProfile,
} from "@/entities/profile/api";
import type { PatchBioRequest, PatchProfileRequest } from "@/entities/profile/model/dto";
import type { Profile } from "@/entities/profile/model/types";
import { isMockMode } from "@/shared/config/env";

import { profile as mockProfile } from "../api/mock";
import { mapProfileDtoToProfile } from "@/entities/profile/lib/mappers";

export const myProfileQueryKey = ["me", "profile"];

export function useMyProfile() {
    return useQuery<Profile>({
        queryKey: myProfileQueryKey,
        queryFn: async () => {
            if (isMockMode) return mockProfile;

            const [profileDto, bioDto] = await Promise.all([
                getMyProfile(),
                getMyBio(),
            ]);

            return mapProfileDtoToProfile({ ...profileDto, ...bioDto });
        },
    });
}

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