import type { Gender } from '../model/types';

import MalePlaceholder from '@/shared/assets/avatar-male-placeholder.png';
import FemalePlaceholder from '@/shared/assets/avatar-female-placeholder.png';
import NeutralPlaceholder from '@/shared/assets/avatar-neutral-placeholder.png';

type AvatarGender = {
    variant: Gender;
}

const placeholderByGender = {
    male: MalePlaceholder,
    female: FemalePlaceholder,
    other: NeutralPlaceholder,
} as const;

export default function AvatarPlaceholder({ variant }: AvatarGender) {
    return (
        <img
            src={placeholderByGender[variant]}
            alt={`${variant} avatar placeholder`}
            className="size-full object-cover"
        />
    );
}