import type { ProfilePreviewData } from "../model/types";
import { formatDistanceKm } from "@/features/recommendations/lib/formatDistanceKm";
import ProfilePicture from "@/entities/profile/ui/ProfilePicture";

type ProfilePreviewHeroProps = {
    profile: ProfilePreviewData;
    distanceKm?: number | null;
};

export default function ProfilePreviewHero({
    profile,
    distanceKm
}: ProfilePreviewHeroProps) {
    const isOnline = profile.online;
    const distanceLabel = formatDistanceKm(distanceKm);

    return (
        <div className="p-3 md:pr-0">
            <div className="relative h-72 md:h-full">
                <ProfilePicture
                    avatar={profile.avatar}
                    firstName={profile.firstName}
                    gender={profile.gender}
                    className="rounded-2xl"
                    fill
                />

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

                <div className="absolute bottom-4 left-4 right-4 rounded-2xl bg-background/90 px-4 py-2.5 shadow-sm backdrop-blur-sm">
                    <p className="text-xs text-muted-foreground">Location</p>

                    <p className="text-sm font-medium">
                        {profile.location.name}

                        {distanceLabel && (
                            <>
                                <span className="shrink-0 px-2 text-muted-foreground">
                                    •
                                </span>
                                <span className="shrink-0 text-muted-foreground">
                                    {distanceLabel}
                                </span>
                            </>
                        )}
                    </p>
                </div>
            </div>
        </div>
    );
}
