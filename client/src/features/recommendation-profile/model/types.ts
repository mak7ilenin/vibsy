import type { Profile } from "@/entities/profile/model/types";

export type RecommendationProfileData = Omit<
    Profile,
    'userId' | 'location' | 'lookingFor' | 'ageRange' | 'conversationHook' | 'updatedAt'
> & {
    location: string;
    distanceKm: number;
    interests: string[];
};