import { useQuery } from "@tanstack/react-query";

import { isMockMode } from "@/shared/config/env";
import type { ProfilePreviewData } from "../model/types";
import { getUserBio, getUserProfile } from "@/entities/profile/api";

import { mockProfilePreview } from "./mock";
import { mapProfileToProfilePreviewData } from "../lib/mappers";
import { mapProfileDtoToProfile } from "@/entities/profile/lib/mappers";

export function useProfilePreview(profileId: number) {
    return useQuery<ProfilePreviewData>({
        queryKey: ['profile-preview'],
        queryFn: async () => {
            if (profileId === null) {
                throw new Error("Profile id is required");
            }

            if (isMockMode) return mockProfilePreview;

            const [userBio, userProfile] = await Promise.all([
                getUserBio(profileId),
                getUserProfile(profileId)
            ]);

            return mapProfileToProfilePreviewData(
                mapProfileDtoToProfile({ ...userProfile, ...userBio })
            );
        },
    });
}