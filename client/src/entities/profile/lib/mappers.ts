import type { Profile, ProfileLocation } from "../model/types";
import type { MeProfileDto } from "../model/dto";

export function mapProfileDtoToProfile(dto: MeProfileDto): Profile {
    return {
        id: dto.id,

        firstName: dto.firstName,
        birthDate: dto.birthDate,
        gender: dto.gender,
        location: mapLocationToProfileLocation(
            dto.location,
            dto.latitude,
            dto.longitude
        ),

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
        interests: dto.interests,

        online: dto.online,
        profileCompleted: dto.profileCompleted,
    };
}

export function mapLocationToProfileLocation(
    name: string,
    latitude: number,
    longitude: number
): ProfileLocation {
    return { name, latitude, longitude };
}