import type { Profile } from "@/entities/profile/model/types";

const BASE_COMPLETION = 70;

function getAvatarScore(profile: Profile) {
    return profile.avatar ? 15 : 0;
}

function getInterestScore(profile: Profile) {
    const count = profile.interests?.length ?? 0;

    if (count >= 5) return 10;
    if (count >= 3) return 8;
    if (count >= 1) return 4;

    return 0;
}

// function getPromptScore(profile: Profile) {
//     const count = profile.prompts?.length ?? 0;

//     if (count >= 3) return 10;
//     if (count === 2) return 8;
//     if (count === 1) return 5;

//     return 0;
// }

function getConversationHookScore(profile: Profile) {
    return profile.conversationHook?.trim() ? 5 : 0;
}

function hasValidRadius(profile: Profile) {
    return typeof profile.maxRadiusKm === "number" && profile.maxRadiusKm > 0;
}

export function getProfileCompletion(profile: Profile) {
    const radiusPenalty = hasValidRadius(profile) ? 0 : -10;

    const completion =
        BASE_COMPLETION +
        getAvatarScore(profile) +
        getInterestScore(profile) +
        // getPromptScore(profile) +
        getConversationHookScore(profile) +
        radiusPenalty;

    return Math.max(0, Math.min(100, completion));
}

export function getProfileCompletionItems(profile: Profile) {
    return [
        {
            label: "Profile photo",
            done: Boolean(profile.avatar),
        },
        {
            label: "Interests",
            done: (profile.interests?.length ?? 0) >= 3,
        },
        // {
        //     label: "Prompts",
        //     done: (profile.prompts?.length ?? 0) >= 1,
        // },
        {
            label: "Conversation hook",
            done: Boolean(profile.conversationHook?.trim()),
        },
        {
            label: "Search radius",
            done: hasValidRadius(profile),
        },
    ];
}

export function getProfileCompletionMessage(completion: number) {
    if (completion < 60) {
        return {
            title: "Needs attention",
            description: "Some important profile details are missing or incomplete.",
        };
    }

    if (completion < 75) {
        return {
            title: "Profile is ready",
            description: "You have the essentials. Add personality to stand out more.",
        };
    }

    if (completion < 90) {
        return {
            title: "Looking good!",
            description: "Your profile has enough personality to start matching.",
        };
    }

    return {
        title: "Profile is strong",
        description: "You’re giving others clear reasons to start a conversation.",
    };
}
