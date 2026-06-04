import { useState } from "react";

import type { Profile } from "@/entities/profile/model/types";

import ProfileHero from "./hero/ProfileHero";
import AboutCard from "./cards/AboutCard";
import PreferencesCard from "./cards/PreferencesCard";
import LifestyleCard from "./cards/LifestyleCard";
import InterestsCard from "./cards/InterestsCard";
// import PromptsCard from "./cards/PromptsCard";

import EditProfileSheet from "./edit/EditProfileSheet";
import type { EditProfileSection } from "./edit/editSections";
import ProfilePreviewDialog from "@/features/profile-preview/ui/ProfilePreviewDialog";

type MeProfileViewProps = {
    profile: Profile;
};

export default function MeProfileView({ profile }: MeProfileViewProps) {
    const [editSection, setEditSection] =
        useState<EditProfileSection | null>(null);
    const [isPreviewOpen, setIsPreviewOpen] = useState(false);

    return (
        <div className="mx-auto flex w-full max-w-5xl flex-col gap-5 px-4 sm:px-0">
            <div>
                <h1 className="text-2xl font-semibold tracking-tight">
                    My Profile
                </h1>
                <p className="text-sm text-muted-foreground">
                    Manage how your profile appears to others
                </p>
            </div>

            <ProfileHero
                profile={profile}
                onEditPhoto={() => setEditSection("photo")}
                onPreviewProfile={() => setIsPreviewOpen(true)}
            />

            <div className="grid gap-4 lg:grid-cols-2 lg:items-start">
                <div className="flex flex-col gap-4">
                    <AboutCard
                        profile={profile}
                        onEdit={() => setEditSection("about")}
                        onEditConversationHook={() =>
                            setEditSection("conversation-hook")
                        }
                    />

                    <LifestyleCard
                        profile={profile}
                        onEdit={() => setEditSection("lifestyle")}
                    />
                </div>

                <div className="flex flex-col gap-4">
                    <PreferencesCard
                        profile={profile}
                        onEdit={() => setEditSection("preferences")}
                    />

                    <InterestsCard
                        profile={profile}
                        onEdit={() => setEditSection("interests")}
                    />

                    {/* <PromptsCard
                        profile={profile}
                        onEdit={() => setEditSection("prompts")}
                    /> */}
                </div>
            </div>

            <EditProfileSheet
                profile={profile}
                section={editSection}
                open={editSection !== null}
                onOpenChange={(open) => {
                    if (!open) setEditSection(null);
                }}
            />

            <ProfilePreviewDialog
                isOpen={isPreviewOpen}
                onOpenChange={setIsPreviewOpen}
                isLoading={!profile}
                profile={profile}
                mode="public-preview"
            />
        </div>
    );
}
