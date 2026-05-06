export type Gender = 'male' | 'female' | 'other';
export type LookingForGender = "male" | "female" | "both";

export type RelationshipType =
    | "friendship"
    | "dating"
    | "long_term"
    | "casual";

export type Smoking = "yes" | "no" | "sometimes";
export type Drinking = "yes" | "no" | "occasionally";
export type ActivityLevel = "low" | "moderate" | "high";
export type SleepSchedule = "early_bird" | "night_owl" | "flexible";
export type Cortisol = "low" | "medium" | "high";

export type Vibe =
    | 'locked_in'
    | 'romantic'
    | 'yapper'
    | 'nonchalant'
    | 'main_character'
    | 'nerd';

export type ProfileLocation = {
    name: string;
    latitude: number;
    longitude: number;
}

export interface Profile {
    id: number;
    userId: number;

    firstName: string;
    lastName: string;
    birthDate: Date;
    gender: Gender;
    location: ProfileLocation;

    lookingFor: LookingForGender;
    ageRange: [number, number];
    relationshipType: RelationshipType;

    smoking: Smoking;
    drinking: Drinking;
    activityLevel: ActivityLevel;
    sleepSchedule: SleepSchedule;

    vibe: Vibe;
    cortisol: Cortisol;

    aboutMe: string;
    avatar: string;
    conversationHook: string;

    online: boolean;
    createdAt: Date;
    updatedAt: Date;
}