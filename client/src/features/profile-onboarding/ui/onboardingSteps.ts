import BasicInfoStep from "./steps/BasicInfoStep";
import PreferencesStep from "./steps/PreferencesStep";
import LifestyleStep from "./steps/LifestyleStep";
import VibeStep from "./steps/VibeStep";
import FinalStep from "./steps/FinalStep";

const onboardingSteps = [
    {
        title: "Basic info",
        description: "Tell us who you are.",
        component: BasicInfoStep,
        fields: [
            'firstName',
            'lastName',
            'birthDate',
            'gender',
            'location',
        ] as const,
    },
    {
        title: "Match preferences",
        description: "Tell us who you're looking for.",
        component: PreferencesStep,
        fields: [
            'lookingFor',
            'relationshipType',
            'lookingForAgeRange',
        ] as const,
    },
    {
        title: "Lifestyle",
        description: "Share a bit about your daily habits.",
        component: LifestyleStep,
        fields: [
            'smoking',
            'drinking',
            'activityLevel',
            'sleepSchedule',
        ] as const,
    },
    {
        title: "Your vibe",
        description: "Show your personality and stand out.",
        component: VibeStep,
        fields: [
            'vibe',
            'cortisol',
        ] as const,
    },
    {
        title: "Final touches",
        description: "Add a bit more about yourself to stand out.",
        component: FinalStep,
        fields: [
            'aboutMe',
            'pictureUrl',
            'conversationHook',
        ] as const,
    },
];

export default onboardingSteps;