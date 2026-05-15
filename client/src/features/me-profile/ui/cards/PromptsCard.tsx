import type { Profile } from "@/entities/profile/model/types";

import SectionCard from "../components/SectionCard";
import PromptAnswerCard from "../components/PromptAnswerCard";

type PromptsCardProps = {
    profile: Profile;
    onEdit?: () => void;
};

export default function PromptsCard({ profile, onEdit }: PromptsCardProps) {
    const prompts = profile.prompts ?? [];

    return (
        <SectionCard title="Prompts" onEdit={onEdit}>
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
