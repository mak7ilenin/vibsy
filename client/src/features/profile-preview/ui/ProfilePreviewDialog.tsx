import { Dialog, DialogContent } from "@/shared/ui/dialog";

import type { ProfilePreviewData, ProfilePreviewContext } from "../model/types";
import { getProfilePreviewDetails } from "../lib/getProfilePreviewDetails";

import ProfilePreviewHero from "./ProfilePreviewHero";
import ProfilePreviewDetails from "./ProfilePreviewDetails";
import ProfilePreviewInterests from "./ProfilePreviewInterests";
import ProfilePreviewWhyMatch from "./ProfilePreviewWhyMatch";
import ProfilePreviewPrompts from "./ProfilePreviewPrompts";
import ProfilePreviewHeader from "./ProfilePreviewHeader";
import ProfilePreviewAbout from "./ProfilePreviewAbout";
import ProfilePreviewConversationHook from "./ProfilePreviewConversationHook";

type ProfilePreviewDialogProps = {
    isOpen: boolean;
    onOpenChange: (open: boolean) => void;
    profile: ProfilePreviewData;
    context?: ProfilePreviewContext;
    mode: "recommendation" | "public-preview";
};

export default function ProfilePreviewDialog({
    isOpen,
    onOpenChange,
    profile,
    context,
    mode,
}: ProfilePreviewDialogProps) {
    const details = getProfilePreviewDetails(profile);
    const interests = profile.interests ?? [];
    const isRecommendation = mode === "recommendation";

    return (
        <Dialog open={isOpen} onOpenChange={onOpenChange}>
            <DialogContent
                className="
                    max-h-[calc(100dvh-2rem)]
                    sm:max-h-[calc(100dvh-6rem)]
                    overflow-hidden p-0
                    sm:max-w-5xl
                    md:w-[min(64rem,calc(100vw-4rem))]
                "
            >
                <div
                    className="
                            grid max-h-[calc(100dvh-2rem)] grid-cols-1
                            overflow-y-auto
                            md:grid-cols-2 md:overflow-hidden
                        "
                >
                    <ProfilePreviewHero profile={profile} />

                    <div className="min-w-0 px-5 py-5 md:overflow-y-auto md:px-6 md:py-6">
                        <ProfilePreviewHeader
                            isRecommendation={isRecommendation}
                            profile={profile}
                            context={context}
                        />

                        <ProfilePreviewAbout profile={profile} />

                        <ProfilePreviewConversationHook value={profile.conversationHook} />

                        <ProfilePreviewInterests interests={interests} />

                        <ProfilePreviewPrompts prompts={profile.prompts} />

                        <ProfilePreviewDetails details={details} />

                        <ProfilePreviewWhyMatch reasons={context?.reasons} />
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
}
