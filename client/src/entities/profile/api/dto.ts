import type {
    ActivityLevel,
    Cortisol,
    Drinking,
    Gender,
    LookingForGender,
    RelationshipType,
    SleepSchedule,
    Smoking,
    Vibe,
} from "../model/types";

export interface PatchMeProfileRequest {
    firstName?: string;
    aboutMe?: string;
    pictureUrl?: string;
    location?: string;
    latitude?: number;
    longitude?: number;
    maxRadiusKm?: number;
    birthDate?: string;
    gender?: Gender;
}

export interface PatchMeBioRequest {
    lookingFor?: LookingForGender;
    lookingForAgeMin?: number;
    lookingForAgeMax?: number;
    relationshipType?: RelationshipType;
    smoking?: Smoking;
    drinking?: Drinking;
    activityLevel?: ActivityLevel;
    sleepSchedule?: SleepSchedule;
    vibe?: Vibe;
    cortisol?: Cortisol;
    conversationHook?: string;
}

export interface MeProfileResponse {
    firstName: string;
    aboutMe: string;
    pictureUrl: string;
    location: string;
    latitude: number;
    longitude: number;
    maxRadiusKm: number;
    birthDate: string;
    gender: Gender;
    profileCompleted: boolean;
}

export interface BioResponse {
    id: number;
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
    conversationHook: string;
    profileCompleted: boolean;
}

export interface PublicProfileResponse {
    id: number;
    location: string;
    aboutMe: string;
    gender: Gender;
    profileCompleted: boolean;
}

export type MeProfileDto = MeProfileResponse & BioResponse;
