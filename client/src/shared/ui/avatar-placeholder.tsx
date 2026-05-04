import MalePlaceholder from '@/shared/assets/avatar-male-placeholder.png';
import FemalePlaceholder from '@/shared/assets/avatar-female-placeholder.png';
import NeutralPlaceholder from '@/shared/assets/avatar-neutral-placeholder.png';

type AvatarGender = {
    gender: 'male' | 'female' | 'other';
}

const placeholderByGender = {
    male: MalePlaceholder,
    female: FemalePlaceholder,
    other: NeutralPlaceholder,
} as const;

export default function AvatarPlaceholder({ gender }: AvatarGender) {
    return (
        <img
            src={placeholderByGender[gender]}
            alt={`${gender} avatar placeholder`}
            className="h-full w-full object-cover"
        />
    );
}