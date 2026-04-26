import * as z from "zod";

export const onboardingSchema = z.object({
    firstName: z.string().min(1, "First name is required"),
    lastName: z.string().min(1, "Last name is required"),
    birthDate: z
        .date({
            error: "Birth date is required",
        })
        .refine((date) => {
            const today = new Date();
            const age = today.getFullYear() - date.getFullYear();

            return age >= 18;
        }, {
            message: "You must be at least 18 years old",
        }),
    location: z.object(
        {
            name: z.string().min(1),
            latitude: z.number(),
            longitude: z.number(),
        },
        { error: "Location is required", }
    ),
    // ---
    lookingFor: z.enum(["male", "female", "both"]),
    lookingForAgeMin: z.number().min(18),
    lookingForAgeMax: z.number().min(18),
    relationshipType: z.enum(["friendship", "dating", "long_term", "casual"]),
    // ---
    smoking: z.enum(["yes", "no", "sometimes"]),
    drinking: z.enum(["yes", "no", "occasionally"]),
    activityLevel: z.enum(["low", "moderate", "high"]),
    sleepSchedule: z.enum(["early_bird", "night_owl", "flexible"]),
    // ---
    vibe: z.enum([
        "locked_in",
        "romantic",
        "yapper",
        "nonchalant",
        "main_character",
        "nerd",
    ]),
    cortisol: z.enum(["low", "medium", "high"]).optional(),
    // ---
    aboutMe: z.string().optional(),
    pictureUrl: z.string().optional(),
    conversationHook: z.string().optional(),

}).refine((data) => data.lookingForAgeMax >= data.lookingForAgeMin, {
    message: 'Minimum age cannot be greater than maximum age',
    path: ['lookingForAgeMin']
});