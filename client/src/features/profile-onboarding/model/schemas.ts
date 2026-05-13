import * as z from "zod";

const REQUIRED_MESSAGE = "This field is required";

const genderSchema = z.enum(
    ["male", "female", "other"],
    REQUIRED_MESSAGE
);

const lookingForSchema = z.enum(
    ["male", "female", "both"],
    REQUIRED_MESSAGE
);

const relationshipTypeSchema = z.enum(
    ["friendship", "dating", "long_term", "casual"],
    REQUIRED_MESSAGE
);

const smokingSchema = z.enum(
    ["yes", "no", "sometimes"],
    REQUIRED_MESSAGE
);

const drinkingSchema = z.enum(
    ["yes", "no", "occasionally"],
    REQUIRED_MESSAGE
);

const activityLevelSchema = z.enum(
    ["low", "moderate", "high"],
    REQUIRED_MESSAGE
);

const sleepScheduleSchema = z.enum(
    ["early_bird", "night_owl", "flexible"],
    REQUIRED_MESSAGE
);

const vibeSchema = z.enum(
    [
        "locked_in",
        "romantic",
        "yapper",
        "nonchalant",
        "main_character",
        "nerd",
    ],
    REQUIRED_MESSAGE
);

const cortisolSchema = z.enum(
    ["low", "medium", "high"],
    REQUIRED_MESSAGE
);

const aboutMeSchema = z
    .string()
    .min(1, REQUIRED_MESSAGE)
    .max(250, "Keep it under 250 characters");

const profileLocationSchema = z.object({
    name: z.string().min(1, "Location is required"),
    latitude: z.number(),
    longitude: z.number(),
});

const requiredLocationSchema = profileLocationSchema
    .nullable()
    .refine((value) => value !== null, {
        message: "Location is required",
    })
    .transform((value) => value!);

function isAtLeastAge(date: Date, minAge: number) {
    const today = new Date();

    const minBirthDate = new Date(
        today.getFullYear() - minAge,
        today.getMonth(),
        today.getDate()
    );

    return date <= minBirthDate;
}

const requiredBirthDateSchema = z
    .date({
        error: "Birth date is required",
    })
    .refine((date) => isAtLeastAge(date, 18), {
        message: "You must be at least 18 years old",
    });

export const onboardingSchema = z.object({
    firstName: z.string().min(1, "First name is required"),
    gender: genderSchema,
    location: requiredLocationSchema,
    birthDate: requiredBirthDateSchema,

    lookingFor: lookingForSchema,
    relationshipType: relationshipTypeSchema,
    ageRange: z
        .tuple([z.number().min(18), z.number().min(18)])
        .refine(([min, max]) => min <= max, {
            message: "Minimum age cannot be greater than maximum age",
        }),
    maxRadiusKm: z.number().min(0),

    smoking: smokingSchema,
    drinking: drinkingSchema,
    activityLevel: activityLevelSchema,
    sleepSchedule: sleepScheduleSchema,

    vibe: vibeSchema,
    cortisol: cortisolSchema,

    pictureUrl: z.string().optional(),
    aboutMe: aboutMeSchema,
    conversationHook: z
        .string()
        .max(130, "Keep it under 130 characters")
        .optional(),
});

export type OnboardingFormValues = z.input<typeof onboardingSchema>;
export type OnboardingSubmitValues = z.output<typeof onboardingSchema>;

export default onboardingSchema;