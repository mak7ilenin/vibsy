import { useState } from "react";

import { Avatar, AvatarFallback, AvatarImage, AvatarBadge } from "@/shared/ui/avatar";
import { Skeleton } from "@/shared/ui/skeleton";

import AvatarPlaceholder from "@/entities/profile/ui/AvatarPlaceholder";
import type { Gender } from "../model/types";

type ProfileAvatarProps = {
    src?: string | null;
    firstName: string;
    gender: Gender;
    online?: boolean;
    size?: "sm" | "default" | "lg";
};

export default function ProfileAvatar({
    src,
    firstName,
    gender,
    online,
    size = "lg",
}: ProfileAvatarProps) {
    const [status, setStatus] = useState<"idle" | "loading" | "loaded" | "error">(
        src ? "loading" : "idle"
    );

    return (
        <Avatar size={size}>
            {src && (
                <AvatarImage
                    src={src}
                    alt={`${firstName}'s profile photo`}
                    onLoadingStatusChange={setStatus}
                    loading="eager"
                />
            )}

            <AvatarFallback>
                {src && status !== "error" ? (
                    <Skeleton className="h-full w-full rounded-full" />
                ) : (
                    <AvatarPlaceholder
                        className="rounded-full"
                        variant={gender}
                    />
                )}
            </AvatarFallback>

            {online && (
                <AvatarBadge className="bg-emerald-500" />
            )}
        </Avatar>
    );
}