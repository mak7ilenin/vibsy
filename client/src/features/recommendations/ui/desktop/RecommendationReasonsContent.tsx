import { Sparkles } from "lucide-react";

type RecommendationReasonsContentProps = {
    reasons: string[];
};

export default function RecommendationReasonsContent({
    reasons,
}: RecommendationReasonsContentProps) {
    return (
        <>
            <div className="mb-3 flex gap-3 text-primary">
                <Sparkles strokeWidth={1.7} size={22} />
                <h3 className="text-base font-semibold">Why this match</h3>
            </div>

            <ul className="space-y-2 text-sm">
                {reasons.map((reason) => (
                    <li
                        key={reason}
                        className="flex gap-2 text-secondary-foreground"
                    >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                        <span className="line-clamp-2">{reason}</span>
                    </li>
                ))}
            </ul>
        </>
    );
}