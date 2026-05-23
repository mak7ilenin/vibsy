import { useQuery } from "@tanstack/react-query";
import { isMockMode } from "@/shared/config/env";

import { getRecommendationsUserIds } from "./index";
import { mockRecommendations } from "./mock";
import { mapRecommendationDtoToRecommendationPreviewData } from "../lib/mappers";

import type { RecommendationPreviewData } from "../model/types";

export const useRecommendations = () => {
    return useQuery<RecommendationPreviewData[]>({
        queryKey: ['recommendations'],
        queryFn: async () => {
            if (isMockMode) return mockRecommendations;

            const recommendationRefs = await getRecommendationsUserIds();

            return Promise.all(
                recommendationRefs.map(mapRecommendationDtoToRecommendationPreviewData)
            );
        }
    });
}