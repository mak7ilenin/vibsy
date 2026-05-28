import type { ProfilePreviewData } from "../model/types"; 

export const mockProfilePreview: ProfilePreviewData = {
    id: 1,

    firstName: "Emma",
    birthDate: "2001-04-18",
    gender: "female",

    location: {
        name: "Tallinn, EE",
        latitude: 59.437,
        longitude: 24.7536,
    },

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
    conversationHook:
        "Ask me about coffee walks, basketball, or the best live music spot in town.",
    prompts: [
        {
            question: "My ideal weekend looks like...",
            answer: "A slow coffee, a city walk, then live music with people who make me laugh.",
        },
        {
            question: "A green flag I appreciate is...",
            answer: "Kindness with a little bit of playful confidence.",
        },
    ],

    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330",

    online: true,
};
