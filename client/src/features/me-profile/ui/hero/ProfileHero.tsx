import {
    CameraIcon,
    EyeIcon,
    MapPinIcon,
} from "lucide-react";

import { Button } from "@/shared/ui/button";
import { Card, CardContent } from "@/shared/ui/card";
import { Badge } from "@/shared/ui/badge";
import { cn } from "@/shared/lib/utils";

import type { Profile } from "@/entities/profile/model/types";
import { getAge } from "@/entities/profile/lib";
import { formatValue } from "@/features/me-profile/lib/format";
import {
    getCortisolBadgeClass,
    getCortisolHeroClass,
} from "../../lib/cortisol";

import ProfileCompletionCard from "./ProfileCompletionCard";
import AvatarPlaceholder from "@/entities/profile/ui/AvatarPlaceholder";

type ProfileHeroProps = {
    profile: Profile;
    onEditPhoto?: () => void;
    onPreviewProfile?: () => void;
};

export default function ProfileHero({
    profile,
    onEditPhoto,
    onPreviewProfile,
}: ProfileHeroProps) {
    const age = getAge(profile.birthDate);

    return (
        <Card
            className={cn(
                "overflow-hidden rounded-3xl",
                getCortisolHeroClass(profile.cortisol)
            )}
        >
            <CardContent className="p-5 sm:p-6">
                <div className="grid gap-6 lg:grid-cols-[220px_1fr_250px] lg:items-center">
                    <div className="flex justify-center lg:justify-start">
                        <div className="relative">

                            {profile.avatar ? (
                                <img
                                    src={profile.avatar}
                                    alt={`${profile.firstName} profile`}
                                    className="size-44 rounded-full object-cover sm:size-52"
                                />
                            ) : (
                                <AvatarPlaceholder
                                    variant={profile.gender}
                                    className="size-44! rounded-full sm:size-52!"
                                />
                            )}

                            <Button
                                type="button"
                                size="icon"
                                variant="secondary"
                                className="absolute bottom-3 right-3 size-10 rounded-full shadow-md"
                                onClick={onEditPhoto}
                            >
                                <CameraIcon className="size-4" />
                            </Button>
                        </div>
                    </div>

                    <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
                        <h2 className="text-3xl font-semibold tracking-tight">
                            {profile.firstName}, {age}
                        </h2>

                        <div className="mt-2 flex items-center gap-1.5 text-sm text-muted-foreground">
                            <MapPinIcon className="size-4" />
                            <span>{profile.location.name}</span>
                        </div>

                        <div className="mt-3 flex flex-wrap justify-center gap-2 lg:justify-start">
                            <Badge className="rounded-full px-3 py-1">
                                {formatValue(profile.vibe)}
                            </Badge>

                            <Badge
                                variant="outline"
                                className={cn(
                                    "rounded-full px-3 py-1",
                                    getCortisolBadgeClass(profile.cortisol)
                                )}
                            >
                                {formatValue(profile.cortisol)} cortisol
                            </Badge>
                        </div>

                        <div className="mt-4 flex max-w-md items-start gap-3">
                            <p className="text-sm leading-6 text-muted-foreground">
                                {profile.conversationHook || profile.aboutMe}
                            </p>
                        </div>

                        <Button
                            type="button"
                            variant="outline"
                            className="gap-2 mt-5"
                            onClick={onPreviewProfile}
                        >
                            <EyeIcon className="size-4" />
                            Preview public profile
                        </Button>
                    </div>

                    <ProfileCompletionCard profile={profile} />
                </div>
            </CardContent>
        </Card>
    );
}
