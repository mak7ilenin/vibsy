import { useQuery } from "@tanstack/react-query";

import {
    getInterests,
    getMyBio,
    getMyProfile,
} from "@/entities/profile/api";
import type { Profile } from "@/entities/profile/model/types";
import { mapProfileDtoToProfile } from "@/entities/profile/lib/mappers";
import { isMockMode } from "@/shared/config/env";

import { mockInterests, profile as mockProfile } from "../api/mock";
import { mapInterestsDtoToInterests } from "../lib/mappers";

export const myProfileQueryKey = ["me", "profile"] as const;
export const interestsQueryKey = ["interests"] as const;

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

export function useInterests() {
    return useQuery<string[]>({
        queryKey: interestsQueryKey,
        queryFn: async () => {
            if (isMockMode) return mockInterests;

            const interests = await getInterests();
            return mapInterestsDtoToInterests(interests);
        },
    });
}
