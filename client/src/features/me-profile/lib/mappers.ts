import type { Profile } from "@/entities/profile/model/types";
import type { EditProfileFormValues } from "../model/types";
import type { InterestDto } from "@/entities/profile/model/dto";

export function mapProfileToEditFormValues(
    profile: Profile
): EditProfileFormValues {
    return {
        firstName: profile.firstName,
        aboutMe: profile.aboutMe,
        birthDate: profile.birthDate,
        gender: profile.gender,
        avatar: profile.avatar,
        location: profile.location,
        maxRadiusKm: profile.maxRadiusKm,
        online: profile.online,

        lookingFor: profile.lookingFor,
        ageRange: profile.ageRange,
        relationshipType: profile.relationshipType,

        smoking: profile.smoking,
        drinking: profile.drinking,
        activityLevel: profile.activityLevel,
        sleepSchedule: profile.sleepSchedule,

        vibe: profile.vibe,
        cortisol: profile.cortisol,

        conversationHook: profile.conversationHook ?? "",
        interests: profile.interests ?? [],
        prompts: profile.prompts ?? [],
    };
}

export function mapInterestsDtoToInterests(interests: InterestDto[]): string[] {
    return interests.map(({ name }) => name);
}