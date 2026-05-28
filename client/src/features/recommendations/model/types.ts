import type { Profile } from "@/entities/profile/model/types";
import type { PublicUserSummary } from "@/entities/user/model/types";

export type RecommendationDto = {
    userId: number;
    distanceKm: number;
    matchPercentage: number;
    profile: PublicUserSummary;
};

export type RecommendationListItemData =
    Pick<Profile, 'id' | 'firstName' | 'avatar' | 'gender' | 'location'> & {
        age: number;
        distanceKm: number;
        matchPercentage: number;
    }

export type RecommendationPreviewData =
    RecommendationListItemData &
    Pick<Profile,
        'aboutMe' |
        'vibe' |
        'activityLevel' |
        'cortisol' |
        'conversationHook' |
        'relationshipType' |
        'interests'
    > & {
        reasons: string[] // not implemented yet
    };

export type SwipeDirection = "left" | "right";