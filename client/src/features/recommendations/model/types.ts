import type { Profile } from "@/entities/profile/model/types";

export type RecommendationDto = {
    userId: number;
    distanceKm: number;
    matchPercentage: number;
};

export type RecommendationListItem =
    Pick<Profile, 'id' | 'firstName' | 'avatar' | 'gender' | 'location'> & {
        age: number;
        distanceKm: number;
        matchPercentage: number;
    }

export type RecommendationPreviewData =
    RecommendationListItem &
    Pick<Profile, 'aboutMe' | 'vibe' | 'activityLevel' | 'cortisol'> &
    { reasons: string[] };

export type SwipeDirection = "left" | "right";