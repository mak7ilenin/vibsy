import type {
    ConnectionPreviewProfile,
    ConnectionResponse,
    ConnectionUser,
} from "../model/types";

export const mockConnections: ConnectionResponse[] = [
    {
        id: 1,
        requesterId: 3,
        receiverId: 2,
        status: "pending",
        createdAt: new Date("2026-05-14T10:30:00"),
    },
    {
        id: 2,
        requesterId: 4,
        receiverId: 2,
        status: "pending",
        createdAt: new Date("2026-05-13T16:45:00"),
    },
    {
        id: 3,
        requesterId: 2,
        receiverId: 5,
        status: "pending",
        createdAt: new Date("2026-05-12T12:15:00"),
    },
    {
        id: 4,
        requesterId: 2,
        receiverId: 6,
        status: "pending",
        createdAt: new Date("2026-05-11T18:20:00"),
    },
    {
        id: 5,
        requesterId: 1,
        receiverId: 2,
        status: "accepted",
        createdAt: new Date("2026-05-10T09:00:00"),
    },
    {
        id: 6,
        requesterId: 2,
        receiverId: 7,
        status: "rejected",
        createdAt: new Date("2026-05-06T09:00:00"),
    },
];

export const mockConnectionProfiles: ConnectionUser[] = [
    {
        id: 1,
        firstName: "Ava",
        gender: "female",
        birthDate: new Date("1998-04-12"),
        location: {
            name: "Tallinn, Estonia",
            latitude: 59.437,
            longitude: 24.7536,
        },
        avatar: "https://api.dicebear.com/9.x/adventurer/svg?seed=Ava",
        online: true,
    },
    {
        id: 3,
        firstName: "Daniel",
        gender: "male",
        birthDate: new Date("1996-08-21"),
        location: {
            name: "Tartu, Estonia",
            latitude: 58.3776,
            longitude: 26.729,
        },
        avatar: "https://api.dicebear.com/9.x/adventurer/svg?seed=Daniel",
        online: false,
    },
    {
        id: 4,
        firstName: "Maya",
        gender: "female",
        birthDate: new Date("1999-01-05"),
        location: {
            name: "Pärnu, Estonia",
            latitude: 58.3859,
            longitude: 24.4971,
        },
        avatar: "https://api.dicebear.com/9.x/adventurer/svg?seed=Maya",
        online: true,
    },
    {
        id: 5,
        firstName: "Ethan",
        gender: "male",
        birthDate: new Date("1997-11-17"),
        location: {
            name: "Narva, Estonia",
            latitude: 59.3772,
            longitude: 28.1903,
        },
        avatar: "https://api.dicebear.com/9.x/adventurer/svg?seed=Ethan",
        online: true,
    },
    {
        id: 6,
        firstName: "Sofia",
        gender: "female",
        birthDate: new Date("2000-06-30"),
        location: {
            name: "Kohtla-Järve, Estonia",
            latitude: 59.3986,
            longitude: 27.2731,
        },
        avatar: "https://api.dicebear.com/9.x/adventurer/svg?seed=Sofia",
        online: false,
    },
    {
        id: 7,
        firstName: "Nora",
        gender: "female",
        birthDate: new Date("2001-03-19"),
        location: {
            name: "Viljandi, Estonia",
            latitude: 58.3639,
            longitude: 25.59,
        },
        avatar: "https://api.dicebear.com/9.x/adventurer/svg?seed=Nora",
        online: false,
    },
];

type ConnectionProfileDetails = Omit<
    ConnectionPreviewProfile,
    keyof ConnectionUser
>;

const mockConnectionProfileDetails: Record<number, ConnectionProfileDetails> = {
    1: {
        aboutMe:
            "I am happiest around good coffee, soft morning light, and people who can turn a short walk into a long conversation.",
        lookingFor: "both",
        ageRange: [24, 34],
        relationshipType: "dating",
        smoking: "no",
        drinking: "occasionally",
        activityLevel: "moderate",
        sleepSchedule: "flexible",
        vibe: "romantic",
        cortisol: "low",
        conversationHook: "Ask me about the best quiet cafe in Tallinn.",
        interests: ["Coffee walks", "Design", "Weekend markets", "Jazz"],
        prompts: [
            {
                question: "A perfect Sunday includes...",
                answer: "A slow breakfast, a bookstore, and no strict plan.",
            },
        ],
        profileCompleted: true,
        maxRadiusKm: 40,
    },
    3: {
        aboutMe:
            "Curious, calm, and usually planning my next small trip. I like people who are direct, kind, and a little bit playful.",
        lookingFor: "both",
        ageRange: [23, 33],
        relationshipType: "long_term",
        smoking: "no",
        drinking: "occasionally",
        activityLevel: "high",
        sleepSchedule: "early_bird",
        vibe: "nerd",
        cortisol: "medium",
        conversationHook: "Ask me what I am reading this week.",
        interests: ["Cycling", "Books", "Board games", "Museums"],
        prompts: [
            {
                question: "I get weirdly excited about...",
                answer: "Good maps, tiny museums, and very specific playlists.",
            },
        ],
        profileCompleted: true,
        maxRadiusKm: 60,
    },
    4: {
        aboutMe:
            "I like spontaneous plans, sea air, and people who laugh easily. Most evenings I am either cooking or finding live music.",
        lookingFor: "both",
        ageRange: [24, 36],
        relationshipType: "dating",
        smoking: "sometimes",
        drinking: "occasionally",
        activityLevel: "moderate",
        sleepSchedule: "night_owl",
        vibe: "main_character",
        cortisol: "medium",
        conversationHook: "Tell me your favorite song for a late walk.",
        interests: ["Live music", "Cooking", "Sea walks", "Film"],
        prompts: [
            {
                question: "Green flag I notice fast...",
                answer: "Someone who is warm to strangers without performing it.",
            },
        ],
        profileCompleted: true,
        maxRadiusKm: 45,
    },
    5: {
        aboutMe:
            "Practical, active, and always up for a new route through the city. I value honesty and low-drama communication.",
        lookingFor: "female",
        ageRange: [23, 32],
        relationshipType: "long_term",
        smoking: "no",
        drinking: "occasionally",
        activityLevel: "high",
        sleepSchedule: "early_bird",
        vibe: "locked_in",
        cortisol: "low",
        conversationHook: "Ask me about my current running route.",
        interests: ["Running", "Cooking", "Podcasts", "Hiking"],
        prompts: [
            {
                question: "My simple joy is...",
                answer: "Cooking something decent after a long run.",
            },
        ],
        profileCompleted: true,
        maxRadiusKm: 50,
    },
    6: {
        aboutMe:
            "Creative, soft-spoken at first, and very loyal once I am comfortable. I like art spaces, cozy dinners, and good questions.",
        lookingFor: "both",
        ageRange: [22, 31],
        relationshipType: "friendship",
        smoking: "no",
        drinking: "no",
        activityLevel: "low",
        sleepSchedule: "flexible",
        vibe: "nonchalant",
        cortisol: "medium",
        conversationHook: "Ask me what I would paint this week.",
        interests: ["Painting", "Tea", "Indie films", "Photography"],
        prompts: [
            {
                question: "I feel most myself when...",
                answer: "I am making something with my hands.",
            },
        ],
        profileCompleted: true,
        maxRadiusKm: 35,
    },
    7: {
        aboutMe:
            "Warm, talkative, and usually finding a reason to be outside. I enjoy people who can be silly and sincere in the same hour.",
        lookingFor: "male",
        ageRange: [23, 34],
        relationshipType: "casual",
        smoking: "no",
        drinking: "occasionally",
        activityLevel: "moderate",
        sleepSchedule: "night_owl",
        vibe: "yapper",
        cortisol: "high",
        conversationHook: "Ask me where to watch the sunset in Viljandi.",
        interests: ["Festivals", "Swimming", "Dogsitting", "Baking"],
        prompts: [
            {
                question: "A tiny hill I will die on...",
                answer: "Dessert is better when shared.",
            },
        ],
        profileCompleted: true,
        maxRadiusKm: 55,
    },
};

export const mockConnectionPreviewProfiles: ConnectionPreviewProfile[] =
    mockConnectionProfiles.map((profile) => ({
        ...profile,
        ...mockConnectionProfileDetails[profile.id],
    }));
