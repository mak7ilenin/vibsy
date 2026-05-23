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
} from "./types";

export interface ProfileDto {
    id: number;
    firstName: string;
    aboutMe: string;
    pictureUrl: string;
    location: string;
    latitude: number;
    longitude: number;
    maxRadiusKm: number;
    birthDate: string;
    gender: Gender;
}

export interface BioDto {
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

export type PatchProfileRequest = Omit<
    Partial<ProfileDto>, 'id'
>;

export type PatchBioRequest = Omit<
    Partial<BioDto>, 'id' | 'profileCompleted'
>;

export type MeProfileDto = ProfileDto & BioDto;
