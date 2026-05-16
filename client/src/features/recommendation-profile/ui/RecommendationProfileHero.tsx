import type { Profile } from "@/entities/profile/model/types";
import type { RecommendationProfileData } from "../model/types";

import ProfilePicture from "@/entities/profile/ui/ProfilePicture";

type RecommendationProfileHeroProps = {
    profile: RecommendationProfileData | Profile;
};

export default function RecommendationProfileHero({
    profile,
}: RecommendationProfileHeroProps) {
    const location =
        typeof profile.location === "string"
            ? profile.location
            : profile.location.name;
    const isOnline = "online" in profile ? profile.online : null;

    return (
        <div className="p-3 md:pr-0">
            <div className="relative h-72 md:h-full">
                <ProfilePicture
                    avatar={profile.avatar}
                    firstName={profile.firstName}
                    gender={profile.gender}
                    fill
                    className="rounded-2xl"
                />

                {isOnline !== null && (
                    <div className="absolute left-4 top-4 rounded-full bg-background/90 px-3 py-1 text-sm shadow-sm backdrop-blur-sm">
                        <span className="inline-flex items-center gap-2">
                            <span
                                className={[
                                    "size-2 rounded-full",
                                    isOnline
                                        ? "bg-emerald-500"
                                        : "bg-muted-foreground",
                                ].join(" ")}
                            />
                            {isOnline ? "Online" : "Offline"}
                        </span>
                    </div>
                )}

                <div className="absolute bottom-4 left-4 right-4 rounded-2xl bg-background/90 px-4 py-2.5 shadow-sm backdrop-blur-sm">
                    <p className="text-xs text-muted-foreground">Location</p>

                    <p className="mt-0.5 text-sm font-medium">
                        {location}
                        {"distanceKm" in profile && (
                            <span className="text-muted-foreground">
                                {" "}
                                - {profile.distanceKm} km away
                            </span>
                        )}
                    </p>
                </div>
            </div>
        </div>
    );
}
