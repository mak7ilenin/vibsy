import type { RecommendationProfileData } from "../model/types"; 

export const mockRecommendationProfile: RecommendationProfileData = {
    id: 1,

    firstName: "Emma",
    birthDate: new Date("2001-04-18"),
    gender: "female",

    location: "Tallinn, EE",
    distanceKm: 44,

    relationshipType: "long_term",

    smoking: "no",
    drinking: "occasionally",
    activityLevel: "high",
    sleepSchedule: "early_bird",

    vibe: "romantic",
    cortisol: "medium",

    interests: ["Coffee walks", "Basketball", "Live music", "Travel", "Cooking"],

    aboutMe:
        "I love cozy coffee places, spontaneous walks, and finding small adventures in everyday life. Usually down for basketball, good music, or a late-night conversation about absolutely random things.",

    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330",

    online: true,

    createdAt: new Date("2026-01-12T10:30:00.000Z"),
};