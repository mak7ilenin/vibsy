import type { Profile } from "@/entities/profile/model/types"

export type MeProfile = Omit<Profile, 'location'> & {
    age: number;
    location: string;
}