import type {
    Gender, LookingForGender, RelationshipType,
    Smoking, Drinking, ActivityLevel, SleepSchedule,
    Cortisol, Vibe
} from "../model/types";

export interface ProfileDto {
    id: number;
    userId: number;

    firstName: string;
    lastName: string;
    birthDate: string;
    gender: Gender;

    location: string;
    latitude: number;
    longitude: number;
    maxRadiusKm: number;

    lookingFor: LookingForGender;
    lookingForAgeMin: number;
    lookingForAgeMax: number;
    relationshipType: RelationshipType;

    smoking: Smoking;
    drinking: Drinking;
    activityLevel: ActivityLevel;
    sleepSchedule: SleepSchedule;

    vibe: Vibe;
    cortisol: Cortisol;

    aboutMe: string;
    pictureUrl: string;
    conversationHook: string;

    online: boolean;
    createdAt: string;
    updatedAt: string;
}