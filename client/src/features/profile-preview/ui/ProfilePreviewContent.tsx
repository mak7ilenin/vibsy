import { MessageCircleIcon } from "lucide-react";

import { useOpenOrCreateChat } from "@/features/chats/api/mutations";
import { Button } from "@/shared/ui/button";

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
    profile: ProfilePreviewData;
    context?: ProfilePreviewContext;
    mode: "recommendation" | "public-preview" | "connection";
};

export default function ProfilePreviewContent({
    profile,
    context,
    mode,
}: ProfilePreviewDialogProps) {
    const details = getProfilePreviewDetails(profile);
    const interests = profile.interests ?? [];
    const isRecommendation = mode === "recommendation";
    const isConnection = mode === "connection";
    const openChatMutation = useOpenOrCreateChat();

    return (
        <div
            className="
                grid max-h-[calc(100dvh-2rem)] grid-cols-1
                overflow-y-auto
                md:grid-cols-2 md:overflow-hidden
            "
        >
            <ProfilePreviewHero
                profile={profile}
                distanceKm={context?.distanceKm}
            />

            <div className="min-w-0 px-5 py-5 md:overflow-y-auto md:px-6 md:py-6">
                <ProfilePreviewHeader
                    mode={mode}
                    profile={profile}
                    context={context}
                />

                {isConnection && (
                    <Button
                        type="button"
                        className="mt-5"
                        onClick={() => openChatMutation.mutate(profile.id)}
                        disabled={openChatMutation.isPending}
                    >
                        <MessageCircleIcon className="size-4" />
                        Message
                    </Button>
                )}

                <ProfilePreviewAbout profile={profile} />

                <ProfilePreviewConversationHook value={profile.conversationHook} />

                <ProfilePreviewInterests interests={interests} />

                <ProfilePreviewPrompts prompts={profile.prompts} />

                <ProfilePreviewDetails details={details} />

                {isRecommendation && <ProfilePreviewWhyMatch reasons={context?.reasons} />}
            </div>
        </div>
    );
}
