import { api } from "@/shared/api/client";
import type { RecommendationDto } from "../model/types";

export function getRecommendationsUsers() {
    return api<RecommendationDto[]>('/recommendations?detailed=true', {
        method: 'GET'
    });
}