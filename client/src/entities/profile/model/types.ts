export type Gender = 'male' | 'female' | 'other';

export type Vibe =
    | 'locked_in'
    | 'romantic'
    | 'yapper'
    | 'nonchalant'
    | 'main_character'
    | 'nerd';

export type Location = {
    name: string;
    latitude: number;
    longitude: number;
}

export type Profile = {
    id: number;
    userId: number;

    firstName: string;
    lastName: string;
    birthDate: Date;
    gender: Gender;
    
    location: Location;
    maxRadiusKm: number;
    
    lookingFor: 'male' | 'female' | 'both';
    ageRange: [number, number];
    relationshipType: 'friendship' | 'dating' | 'long_term' | 'casual';
    
    smoking: 'yes' | 'no' | 'sometimes';
    drinking: 'yes' | 'no' | 'occasionally';
    activityLevel: 'low' | 'moderate' | 'high';
    sleepSchedule: 'early_bird' | 'night_owl' | 'flexible';
    
    vibe: Vibe;
    cortisol: 'low' | 'medium' | 'high';

    aboutMe: string;
    avatar: string;
    conversationHook: string;
    
    online: boolean;
    createdAt: Date;
    updatedAt: Date;
}