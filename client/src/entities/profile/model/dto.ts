import type {
    ActivityLevel,
    Cortisol,
    Drinking,
    Gender,
    LookingForGender,
    ProfilePrompt,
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
    online: boolean;
    profileCompleted: boolean;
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
    interests: string[];
    prompts?: ProfilePrompt[]; // optional
}

export type PatchProfileRequest = Omit<
    Partial<ProfileDto>, 'id'
>;

export type PatchBioRequest = Omit<
    Partial<BioDto>, 'id' | 'profileCompleted'
>;

export type MeProfileDto = ProfileDto & BioDto;

export type InterestDto = {
    id: number;
    name: string;
};