import type {
    PatchMeProfileRequest,
    PatchMeBioRequest,
} from "@/entities/profile/api/dto";

import type { OnboardingSubmitValues } from "../model/schemas";

export function mapOnboardingToPatchMeProfileRequest(
    values: OnboardingSubmitValues
): PatchMeProfileRequest {
    return {
        firstName: values.firstName,
        birthDate: values.birthDate.toISOString().slice(0, 10),
        gender: values.gender,
        
        aboutMe: values.aboutMe,
        pictureUrl: values.pictureUrl,

        location: values.location.name,
        latitude: values.location.latitude,
        longitude: values.location.longitude,

        maxRadiusKm: values.maxRadiusKm,
    };
}

export function mapOnboardingToPatchMeBioRequest(
    values: OnboardingSubmitValues
): PatchMeBioRequest {
    return {
        lookingFor: values.lookingFor,
        lookingForAgeMin: values.ageRange[0],
        lookingForAgeMax: values.ageRange[1],
        relationshipType: values.relationshipType,

        smoking: values.smoking,
        drinking: values.drinking,
        activityLevel: values.activityLevel,
        sleepSchedule: values.sleepSchedule,

        vibe: values.vibe,
        cortisol: values.cortisol,
        conversationHook: values.conversationHook,
    };
}