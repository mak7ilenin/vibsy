import {
    ActivityIcon,
    CigaretteIcon,
    GlassWaterIcon,
    HeartIcon,
    MoonIcon,
    SparklesIcon,
    ZapIcon,
} from "lucide-react";

import type { RecommendationProfileData } from "../model/types";
import { getLabel } from "./formatProfileValue";
import {
    activityLevelLabels,
    cortisolLabels,
    drinkingLabels,
    relationshipTypeLabels,
    sleepScheduleLabels,
    smokingLabels,
    vibeLabels,
} from "./profileLabels";

export function getRecommendationDetails(profile: RecommendationProfileData) {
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
        {
            icon: SparklesIcon,
            label: "Vibe",
            value: getLabel(vibeLabels, profile.vibe),
        },
        {
            icon: ZapIcon,
            label: "Energy",
            value: getLabel(cortisolLabels, profile.cortisol),
        },
    ];
}