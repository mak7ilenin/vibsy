import type { Gender, Vibe } from "../model/types";

export type ProfileDto = {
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
    
    lookingFor: 'male' | 'female' | 'both';
    lookingForAgeMin: number;
    lookingForAgeMax: number;
    relationshipType: 'friendship' | 'dating' | 'long_term' | 'casual';
    
    smoking: 'yes' | 'no' | 'sometimes';
    drinking: 'yes' | 'no' | 'occasionally';
    activityLevel: 'low' | 'moderate' | 'high';
    sleepSchedule: 'early_bird' | 'night_owl' | 'flexible';
    
    vibe: Vibe;
    cortisol: 'low' | 'medium' | 'high';

    aboutMe: string;
    pictureUrl: string;
    conversationHook: string;
    
    online: boolean;
    createdAt: string;
    updatedAt: string;
}