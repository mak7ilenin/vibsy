import { api } from "@/shared/api/client";
import type { RecommendationDto } from "../model/types";

export function getRecommendationsUserIds() {
    return api<RecommendationDto[]>('/recommendations', {
        method: 'GET'
    });
}