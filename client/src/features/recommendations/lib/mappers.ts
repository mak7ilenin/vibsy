import type { RecommendationDto, RecommendationPreviewData } from "../model/types";
import { getUserBio, getUserProfile } from "@/entities/profile/api";
import { mapLocationToProfileLocation } from "@/entities/profile/lib/mappers";
import { getAge } from "@/entities/profile/lib";

export const mapRecommendationDtoToRecommendationPreviewData = async (
    dto: RecommendationDto
): Promise<RecommendationPreviewData> => {    
    const [bio, profile] = await Promise.all([
        getUserBio(dto.userId),
        getUserProfile(dto.userId),
    ]);

    return {
        id: profile.id,
        firstName: profile.firstName,
        avatar: profile.pictureUrl,
        gender: profile.gender,
        location: mapLocationToProfileLocation(
            profile.location,
            profile.latitude,
            profile.longitude
        ),
        age: getAge(profile.birthDate),

        aboutMe: profile.aboutMe,
        conversationHook: bio.conversationHook,
        vibe: bio.vibe,
        relationshipType: bio.relationshipType,
        activityLevel: bio.activityLevel,
        cortisol: bio.cortisol,
        interests: bio.interests,

        distanceKm: dto.distanceKm,
        matchPercentage: dto.matchPercentage,
        reasons: [] // not implemented yet
    }
};