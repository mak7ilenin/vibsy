import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/shared/ui/dialog";
import { Badge } from "@/shared/ui/badge";
import { cn } from "@/shared/lib/utils";

import type { Profile } from "@/entities/profile/model/types";
import { getAge } from "@/entities/profile/lib";

import type { RecommendationProfileData } from "../model/types";
import { mockRecommendationProfile } from "../api/mock";
import { getRecommendationDetails } from "../lib/getRecommendationDetails";
import { getLabel } from "../lib/formatProfileValue";
import { cortisolLabels, vibeLabels } from "../lib/profileLabels";

import RecommendationProfileHero from "./RecommendationProfileHero";
import RecommendationProfileDetails from "./RecommendationProfileDetails";
import RecommendationProfileInterests from "./RecommendationProfileInterests";
import RecommendationProfileWhyMatch from "./RecommendationProfileWhyMatch";
import RecommendationProfileDialogSkeleton from "./RecommendationProfileDialogSkeleton";

type PreviewProfile = Profile | RecommendationProfileData;

type RecommendationProfileDialogProps = {
    isOpen: boolean;
    onOpenChange: (open: boolean) => void;
    recommendationId?: RecommendationProfileData["id"] | null;
    profile?: PreviewProfile | null;
    matchPercentage?: number;
    reasons?: string[];
    mode?: "recommendation" | "public-preview";
};

function getCortisolBadgeClass(value: PreviewProfile["cortisol"]) {
    switch (value) {
        case "low":
            return "border-emerald-500/30 bg-emerald-500/10 text-emerald-400";
        case "medium":
            return "border-amber-500/30 bg-amber-500/10 text-amber-300";
        case "high":
            return "border-rose-500/30 bg-rose-500/10 text-rose-300";
    }
}

function ConversationHook({ value }: { value?: string }) {
    const hook = value?.trim();

    if (!hook) return null;

    return (
        <section className="mt-4 rounded-2xl border border-primary/20 bg-primary/10 p-4">
            <p className="mb-1.5! text-xs font-semibold uppercase text-primary">
                Conversation starter
            </p>
            <p className="text-sm leading-5">{hook}</p>
        </section>
    );
}

function ProfilePrompts({ prompts }: Pick<PreviewProfile, "prompts">) {
    const answeredPrompts = (prompts ?? []).filter(
        (prompt) => prompt.question.trim() && prompt.answer.trim()
    );

    if (answeredPrompts.length === 0) return null;

    return (
        <section className="mt-4">
            <h3 className="mb-2! text-base font-semibold">Prompts</h3>
            <div className="grid gap-2">
                {answeredPrompts.map((prompt) => (
                    <article
                        key={prompt.question}
                        className="rounded-2xl bg-muted/35 p-3"
                    >
                        <p className="text-[0.7rem] font-semibold uppercase leading-4 text-muted-foreground">
                            {prompt.question}
                        </p>
                        <p className="mt-1.5! text-sm leading-5">
                            {prompt.answer}
                        </p>
                    </article>
                ))}
            </div>
        </section>
    );
}

export default function RecommendationProfileDialog({
    isOpen,
    onOpenChange,
    recommendationId,
    profile: profileProp,
    matchPercentage,
    reasons,
    mode = "recommendation",
}: RecommendationProfileDialogProps) {
    if (!profileProp && !recommendationId) return null;

    // Later this will be replaced with real fetch logic for recommendations.
    const isLoading = false;
    const profile = profileProp ?? mockRecommendationProfile;

    const age = getAge(profile.birthDate);
    const details = getRecommendationDetails(profile);
    const interests = profile.interests ?? [];
    const showRecommendationCopy = mode === "recommendation";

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
                {isLoading ? (
                    <RecommendationProfileDialogSkeleton />
                ) : (
                    <div
                        className="
                            grid max-h-[calc(100dvh-2rem)] grid-cols-1
                            overflow-y-auto
                            md:grid-cols-2 md:overflow-hidden
                        "
                    >
                        <RecommendationProfileHero profile={profile} />

                        <div className="min-w-0 px-5 py-5 md:overflow-y-auto md:px-6 md:py-6">
                            <DialogHeader className="text-left">
                                <div className="flex items-start justify-between gap-4 pr-8">
                                    <div className="min-w-0">
                                        <DialogTitle className="mb-3! font-heading text-3xl font-semibold leading-none tracking-tight md:text-4xl">
                                            {profile.firstName}, {age}
                                        </DialogTitle>

                                        <DialogDescription className="mt-1.5 text-sm leading-5 lg:max-w-72">
                                            {showRecommendationCopy
                                                ? "A quick profile preview before you decide to say hi."
                                                : "This is how your public profile appears to others."}
                                        </DialogDescription>
                                    </div>

                                    {matchPercentage !== undefined && (
                                        <div className="shrink-0 rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
                                            {matchPercentage}% match
                                        </div>
                                    )}
                                </div>

                                <div className="mt-3 flex flex-wrap gap-2">
                                    <Badge className="rounded-full px-3 py-3 text-sm font-semibold">
                                        {getLabel(vibeLabels, profile.vibe)}
                                    </Badge>
                                    <Badge
                                        variant="outline"
                                        className={cn(
                                            "rounded-full px-3 py-3 text-sm font-semibold",
                                            getCortisolBadgeClass(
                                                profile.cortisol
                                            )
                                        )}
                                    >
                                        {getLabel(
                                            cortisolLabels,
                                            profile.cortisol
                                        )}{" "}
                                        cortisol
                                    </Badge>
                                </div>
                            </DialogHeader>

                            <section className="mt-4">
                                <h3 className="mb-1! text-base font-semibold">
                                    About me
                                </h3>

                                <p className="mt-1.5 text-sm leading-5 text-muted-foreground">
                                    {profile.aboutMe}
                                </p>
                            </section>

                            <ConversationHook
                                value={profile.conversationHook}
                            />

                            <RecommendationProfileInterests
                                interests={interests}
                            />

                            <ProfilePrompts prompts={profile.prompts} />

                            <RecommendationProfileDetails details={details} />

                            {showRecommendationCopy && (
                                <RecommendationProfileWhyMatch
                                    reasons={reasons}
                                />
                            )}
                        </div>
                    </div>
                )}
            </DialogContent>
        </Dialog>
    );
}
