import { cn } from "@/shared/lib/utils";
import type { Profile } from '../model/types';
import AvatarPlaceholder from "./AvatarPlaceholder";

const aspectClasses = {
    '9/16': 'aspect-[9/16]',
    '4/5': 'aspect-[4/5]',
    '1/1': 'aspect-square',
} as const;

type AspectRatio = keyof typeof aspectClasses;

type ProfilePictureProps = Pick<
    Profile,
    'avatar' | 'firstName' | 'gender'
> & {
    aspect?: AspectRatio;
    draggable?: boolean;
    fill?: boolean;
    className?: string;
}

export default function ProfilePicture({
    avatar,
    firstName,
    gender,
    aspect,
    draggable = false,
    fill,
    className
}: ProfilePictureProps) {
    return (
        <div
            className={cn(
                'relative overflow-hidden',
                fill
                    ? "min-h-0 h-full w-full"
                    : cn("shrink-0", aspect && aspectClasses[aspect]),
                className
            )}
            onDragStart={(event) => event.preventDefault()}
        >
            {avatar ? (
                <img
                    src={avatar}
                    alt={`${firstName}'s profile photo`}
                    draggable={draggable}
                    className="block h-full w-full object-cover"
                />
            ) : (
                <AvatarPlaceholder
                    className="block h-full w-full"
                    variant={gender}
                />
            )}
        </div>
    );
}
