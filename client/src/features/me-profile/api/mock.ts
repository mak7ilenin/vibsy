import type { Profile } from "@/entities/profile/model/types";

export const profile: Profile = {
    id: 1,

    firstName: "Maksim",
    birthDate: "2000-01-01",
    gender: "male",
    avatar: "https://images.unsplash.com/photo-1519345182560-3f2917c472ef",
    // avatar: "",

    location: {
        name: "Kohtla-Jarve, EE",
        latitude: 59.3986,
        longitude: 27.2731,
    },

    aboutMe:
        "I like building web apps, playing basketball, and finding people with the same vibe.",

    vibe: "nonchalant",
    cortisol: "low",

    // interests: ["Hiking", "Photography", "Coffee", "Tech", "Reading", "Movies"],

    lookingFor: "female",
    relationshipType: "long_term",
    ageRange: [20, 28],
    maxRadiusKm: 70,

    smoking: "no",
    drinking: "occasionally",
    activityLevel: "high",
    sleepSchedule: "night_owl",

    prompts: [
        {
            question: "My ideal weekend looks like...",
            answer: "Playing basketball, coding a bit, then chilling with coffee and friends.",
        },
        {
            question: "A green flag I appreciate is...",
            answer: "When someone is kind, curious, and easy to talk to.",
        },
        {
            question: "We’ll get along if...",
            answer: "You like humor, deep talks, and spontaneous plans.",
        },
    ],
    conversationHook: "Ask me about basketball, League of Legends, or the app I'm building.",

    online: true,
    profileCompleted: true
};

export const mockInterests = [
    "Basketball",
    "Gaming",
    "Coding",
    "Coffee",
    "Movies",
    "Music",
    "Gym",
    "Travel",
];