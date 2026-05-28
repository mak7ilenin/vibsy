import { DialogHeader, DialogTitle, DialogDescription } from "@/shared/ui/dialog";
import { Badge } from "@/shared/ui/badge";
import { cn } from "@/shared/lib/utils";

import type { ProfilePreviewData, ProfilePreviewContext } from "../model/types";
import { getLabel } from "../lib/formatProfileValue";
import { cortisolLabels, vibeLabels } from "../lib/profileLabels";
import { getAge } from "@/entities/profile/lib";

type ProfilePreviewHeaderProps = {
    mode: "recommendation" | "public-preview" | "connection";
    profile: ProfilePreviewData;
    context?: ProfilePreviewContext;
};

function getCortisolBadgeClass(value: ProfilePreviewData["cortisol"]) {
    switch (value) {
        case "low":
            return "border-emerald-500/30 bg-emerald-500/10 text-emerald-400";
        case "medium":
            return "border-amber-500/30 bg-amber-500/10 text-amber-300";
        case "high":
            return "border-rose-500/30 bg-rose-500/10 text-rose-300";
    }
}

export default function ProfilePreviewHeader({
    mode,
    profile,
    context
}: ProfilePreviewHeaderProps) {
    const isRecommendation = mode === 'recommendation';
    const isProfile = mode === 'public-preview';

    const age = getAge(profile.birthDate);

    return (
        <DialogHeader className="text-left">
            <div className="flex items-start justify-between gap-4 pr-8">
                <div className="min-w-0">
                    <DialogTitle className="mb-3! font-heading text-3xl font-semibold leading-none tracking-tight md:text-4xl">
                        {profile.firstName}, {age}
                    </DialogTitle>

                    <DialogDescription className="mt-1.5 text-sm leading-5 lg:max-w-72">
                        {isProfile
                            ? "This is how your public profile appears to others."
                            : "A quick profile preview before you decide to say hi."}
                    </DialogDescription>
                </div>

                {isRecommendation && (
                    <div className="shrink-0 rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
                        {context?.matchPercentage}% match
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
    );
}