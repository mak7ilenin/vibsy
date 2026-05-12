type RecommendationProfileInterestsProps = {
    interests: string[];
};

export default function RecommendationProfileInterests({
    interests,
}: RecommendationProfileInterestsProps) {
    if (interests.length === 0) return null;

    return (
        <section className="mt-4">
            <h3 className="mb-2! text-base font-semibold">Interests</h3>

            <div className="flex flex-wrap gap-2">
                {interests.map((interest) => (
                    <span
                        key={interest}
                        className="
                            rounded-full bg-primary/10 px-3 py-1
                            text-xs font-medium text-primary
                        "
                    >
                        {interest}
                    </span>
                ))}
            </div>
        </section>
    );
}