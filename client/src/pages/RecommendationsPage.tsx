import RecommendationList from "@/features/recommendations/ui/RecommendationList";
import RecommendationPreview from "@/features/recommendations/ui/RecommendationPreview";

export default function RecommendationsPage() {
    return (
        <section className="flex flex-1 gap-4 max-h-150">
            <RecommendationList />
            <RecommendationPreview />
        </section>
    );
}