import type { Profile } from "@/entities/profile/model/types";
import type { ProfilePreviewData } from "../model/types";

export function mapProfileToProfilePreviewData(profile: Profile): ProfilePreviewData {
    return {
        id: profile.id,

        firstName: profile.firstName,
        aboutMe: profile.aboutMe,
        birthDate: profile.birthDate,
        gender: profile.gender,
        location: profile.location,
        avatar: profile.avatar,

        smoking: profile.smoking,
        drinking: profile.drinking,
        activityLevel: profile.activityLevel,
        sleepSchedule: profile.sleepSchedule,

        vibe: profile.vibe,
        cortisol: profile.cortisol,

        relationshipType: profile.relationshipType,
        conversationHook: profile.conversationHook,

        interests: profile.interests ?? [],
        prompts: profile.prompts,

        online: profile.online,
    };
}

