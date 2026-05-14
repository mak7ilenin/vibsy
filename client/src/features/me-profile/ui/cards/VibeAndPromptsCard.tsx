import type { MeProfile } from "../../model/types";

import SectionCard from "../components/SectionCard";
import PromptAnswerCard from "../components/PromptAnswerCard";

type VibeAndPromptsCardProps = {
    profile: MeProfile;
};

export default function VibeAndPromptsCard({
    profile,
}: VibeAndPromptsCardProps) {
    const prompts = profile.prompts ?? [];

    return (
        <SectionCard title="Vibe & prompts">
            {prompts.length > 0 ? (
                <div className="space-y-3">
                    {prompts.map((prompt) => (
                        <PromptAnswerCard
                            key={prompt.question}
                            question={prompt.question}
                            answer={prompt.answer}
                        />
                    ))}
                </div>
            ) : (
                <p className="text-sm text-muted-foreground">
                    No prompts answered yet.
                </p>
            )}
        </SectionCard>
    );
}