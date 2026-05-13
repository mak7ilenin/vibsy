import type { Profile, PublicProfile } from "../model/types";
import type { MeProfileDto, PublicProfileResponse } from "../api/dto";

export function mapMeProfileDtoToProfile(dto: MeProfileDto): Profile {
    return {
        id: dto.id,

        firstName: dto.firstName,
        birthDate: new Date(dto.birthDate),
        gender: dto.gender,
        location: {
            name: dto.location,
            latitude: dto.latitude,
            longitude: dto.longitude,
        },

        lookingFor: dto.lookingFor,
        ageRange: [dto.lookingForAgeMin, dto.lookingForAgeMax],
        relationshipType: dto.relationshipType,
        maxRadiusKm: dto.maxRadiusKm,

        smoking: dto.smoking,
        drinking: dto.drinking,
        activityLevel: dto.activityLevel,
        sleepSchedule: dto.sleepSchedule,

        vibe: dto.vibe,
        cortisol: dto.cortisol,

        aboutMe: dto.aboutMe,
        avatar: dto.pictureUrl,
        conversationHook: dto.conversationHook,

        profileCompleted: dto.profileCompleted,
    };
}

export function mapPublicProfileResponseToPublicProfile(
    dto: PublicProfileResponse
): PublicProfile {
    return {
        id: dto.id,
        location: dto.location,
        aboutMe: dto.aboutMe,
        gender: dto.gender,
        profileCompleted: dto.profileCompleted,
    };
}
