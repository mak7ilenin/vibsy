import { UserRound, Sparkles, Activity } from "lucide-react";
import { formatEnumValue } from "@/features/profile-preview/lib/formatProfileValue";
import { formatValue } from "@/features/me-profile/lib/format";
import type { RecommendationPreviewData } from "../model/types";

export const highlights = (recommendation: RecommendationPreviewData) => [
    {
        icon: UserRound,
        label: "Looking for",
        value: formatEnumValue(recommendation.relationshipType),
    },
    {
        icon: Sparkles,
        label: "Vibe",
        value: formatEnumValue(recommendation.vibe),
    },
    {
        icon: Activity,
        label: "Cortisol",
        value: `${formatValue(recommendation.cortisol)} cortisol`,
    },
].filter((item) => item.value);