import type { ProfilePrompt } from "@/entities/profile/model/types";

type PromptAnswerCardProps = ProfilePrompt;

export default function PromptAnswerCard({
    question,
    answer,
}: PromptAnswerCardProps) {
    return (
        <div className="rounded-2xl space-y-1.5! bg-muted/25 p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                {question}
            </p>

            <p className="mt-2 text-sm leading-6 text-muted-foreground">
                {answer}
            </p>
        </div>
    );
}