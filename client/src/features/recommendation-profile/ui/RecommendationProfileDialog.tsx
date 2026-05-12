import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/shared/ui/dialog";

import type { RecommendationProfileData } from "../model/types";
import { mockRecommendationProfile } from "../api/mock";
import { getRecommendationDetails } from "../lib/getRecommendationDetails";

import { getAge } from "@/entities/profile/lib";

import RecommendationProfileHero from "./RecommendationProfileHero";
import RecommendationProfileDetails from "./RecommendationProfileDetails";
import RecommendationProfileInterests from "./RecommendationProfileInterests";
import RecommendationProfileWhyMatch from "./RecommendationProfileWhyMatch";
import RecommendationProfileDialogSkeleton from "./RecommendationProfileDialogSkeleton";

type RecommendationProfileDialogProps = {
    isOpen: boolean;
    onOpenChange: (open: boolean) => void;
    recommendationId: RecommendationProfileData["id"] | null;
};

export default function RecommendationProfileDialog({
    isOpen,
    onOpenChange,
    recommendationId,
}: RecommendationProfileDialogProps) {
    if (!recommendationId) return null;

    // Later this will be replaced with real fetch logic
    const isLoading = false;
    const profile = mockRecommendationProfile;

    const age = profile ? getAge(profile.birthDate) : null;
    const details = profile ? getRecommendationDetails(profile) : [];

    return (
        <Dialog open={isOpen} onOpenChange={onOpenChange}>
            <DialogContent
                className="
                    max-h-[calc(100dvh-2rem)]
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

                                        <DialogDescription className="mt-1.5 text-sm leading-5 lg:max-w-60">
                                            A quick profile preview before you
                                            decide to say hi.
                                        </DialogDescription>
                                    </div>

                                    <div className="shrink-0 rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
                                        92% match
                                    </div>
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

                            <RecommendationProfileInterests
                                interests={profile.interests}
                            />

                            <RecommendationProfileDetails details={details} />

                            <RecommendationProfileWhyMatch />
                        </div>
                    </div>
                )}
            </DialogContent>
        </Dialog>
    );
}