import type { Profile } from "@/entities/profile/model/types";

export type ProfilePreviewData = Omit<
    Profile,
    | "lookingFor"
    | "ageRange"
    | "maxRadiusKm"
    | "profileCompleted"
>;

export type ProfilePreviewContext = {
    distanceKm?: number;
    matchPercentage?: number;
    reasons?: string[];
};