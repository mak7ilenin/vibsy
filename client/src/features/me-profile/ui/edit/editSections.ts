export type EditProfileSection =
    | "photo"
    | "about"
    | "conversation-hook"
    | "preferences"
    | "lifestyle"
    | "interests"
    | "prompts";

export const editProfileSectionTitles: Record<EditProfileSection, string> = {
    photo: "Edit photo",
    about: "Edit about me",
    "conversation-hook": "Edit conversation hook",
    preferences: "Edit preferences",
    lifestyle: "Edit lifestyle",
    interests: "Edit interests",
    prompts: "Edit prompts",
};

export const editProfileSectionDescriptions: Record<EditProfileSection, string> = {
    photo: "Update your profile photo.",
    about: "Update your name, bio, and location.",
    "conversation-hook": "Give others an easy way to start a chat.",
    preferences: "Update who you want to meet.",
    lifestyle: "Update your habits and daily rhythm.",
    interests: "Update the interests shown on your profile.",
    prompts: "Update your prompt answers.",
};
