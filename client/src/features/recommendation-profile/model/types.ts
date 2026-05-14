import type { Profile } from "@/entities/profile/model/types";

export type RecommendationProfileData = Omit<
    Profile,
    | "location"
    | "lookingFor"
    | "ageRange"
    | "conversationHook"
    | "maxRadiusKm"
    | "profileCompleted"
> & {
    location: string;
    distanceKm: number;
    online: boolean;
    interests: string[];
};
