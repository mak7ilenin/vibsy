import {
    ActivityIcon,
    CigaretteIcon,
    GlassWaterIcon,
    HeartIcon,
    MoonIcon,
} from "lucide-react";

import type { RecommendationProfileData } from "../model/types";
import type { Profile } from "@/entities/profile/model/types";
import { getLabel } from "./formatProfileValue";
import {
    activityLevelLabels,
    drinkingLabels,
    relationshipTypeLabels,
    sleepScheduleLabels,
    smokingLabels,
} from "./profileLabels";

type ProfileWithPreviewDetails = Pick<
    Profile,
    | "relationshipType"
    | "activityLevel"
    | "sleepSchedule"
    | "drinking"
    | "smoking"
    | "cortisol"
> | RecommendationProfileData;

export function getRecommendationDetails(profile: ProfileWithPreviewDetails) {
    return [
        {
            icon: HeartIcon,
            label: "Looking for",
            value: getLabel(relationshipTypeLabels, profile.relationshipType),
        },
        {
            icon: ActivityIcon,
            label: "Lifestyle",
            value: getLabel(activityLevelLabels, profile.activityLevel),
        },
        {
            icon: MoonIcon,
            label: "Sleep",
            value: getLabel(sleepScheduleLabels, profile.sleepSchedule),
        },
        {
            icon: GlassWaterIcon,
            label: "Drinks",
            value: getLabel(drinkingLabels, profile.drinking),
        },
        {
            icon: CigaretteIcon,
            label: "Smoking",
            value: getLabel(smokingLabels, profile.smoking),
        },
    ];
}
