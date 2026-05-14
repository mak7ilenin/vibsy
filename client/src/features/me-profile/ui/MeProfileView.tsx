import type { MeProfile } from "../model/types";

import ProfileHero from "./hero/ProfileHero";
import AboutCard from "./cards/AboutCard";
import PreferencesCard from "./cards/PreferencesCard";
import LifestyleCard from "./cards/LifestyleCard";
import InterestsCard from "./cards/InterestsCard";
import VibeAndPromptsCard from "./cards/VibeAndPromptsCard";

type MeProfileViewProps = {
    profile: MeProfile;
};

export default function MeProfileView({ profile }: MeProfileViewProps) {
    return (
        <div className="mx-auto flex w-full max-w-5xl flex-col gap-5 px-4 py-5 sm:px-0">
            <div>
                <h1 className="text-2xl font-semibold tracking-tight">My Profile</h1>
                <p className="text-sm text-muted-foreground">
                    Manage how your profile appears to others
                </p>
            </div>

            <ProfileHero profile={profile} />

            <div className="grid gap-4 lg:grid-cols-2 lg:items-start">
                <div className="flex flex-col gap-4">
                    <AboutCard profile={profile} />
                    <LifestyleCard profile={profile} />
                </div>

                <div className="flex flex-col gap-4">
                    <PreferencesCard profile={profile} />
                    <InterestsCard profile={profile} />
                    <VibeAndPromptsCard profile={profile} />
                </div>
            </div>
        </div>
    );
}