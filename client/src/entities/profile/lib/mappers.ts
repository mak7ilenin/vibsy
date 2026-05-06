import type { ProfileDto } from "../api/dto";
import type { Profile } from "../model/types";

export function mapProfileDtoToProfile(dto: ProfileDto): Profile {
    return {
        id: dto.id,
        userId: dto.userId,

        firstName: dto.firstName,
        lastName: dto.lastName,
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

        smoking: dto.smoking,
        drinking: dto.drinking,
        activityLevel: dto.activityLevel,
        sleepSchedule: dto.sleepSchedule,

        vibe: dto.vibe,
        cortisol: dto.cortisol,

        aboutMe: dto.aboutMe,
        avatar: dto.pictureUrl,
        conversationHook: dto.conversationHook,

        online: dto.online,
        createdAt: new Date(dto.createdAt),
        updatedAt: new Date(dto.updatedAt),
    };
}