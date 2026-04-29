import * as z from "zod";

const onboardingSchema = z.object({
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
    location: z
        .object({
            name: z.string(),
            latitude: z.number(),
            longitude: z.number(),
        })
        .nullable()
        .superRefine((value, ctx) => {
            if (value === null) {
                ctx.addIssue({
                    code: "custom",
                    message: "Location is required",
                });
            }
        }),
    // ---
    lookingFor:
        z.enum(["male", "female", "both"],
            'This field is required'
        ),
    relationshipType:
        z.enum(["friendship", "dating", "long_term", "casual"],
            'This field is required'
        ),
    lookingForAgeRange: z.tuple([
        z.number().min(18),
        z.number().min(18),
    ]),
    // ---
    smoking:
        z.enum(["yes", "no", "sometimes"],
            'This field is required'
        ),
    drinking:
        z.enum(["yes", "no", "occasionally"],
            'This field is required'
        ),
    activityLevel:
        z.enum(["low", "moderate", "high"],
            'This field is required'
        ),
    sleepSchedule:
        z.enum(["early_bird", "night_owl", "flexible"],
            'This field is required'
        ),
    // ---
    vibe: z.enum([
        "locked_in",
        "romantic",
        "yapper",
        "nonchalant",
        "main_character",
        "nerd",
    ], 'This field is required'),
    cortisol:
        z.enum(["low", "medium", "high"],
            'This field is required'
        ),
    // ---
    pictureUrl: z.string().optional(),
    aboutMe:
        z.string()
            .max(250, 'Keep it under 250 characters')
            .optional(),
    conversationHook:
        z.string()
            .max(130, 'Keep it under 130 characters')
            .optional(),
});

export default onboardingSchema;