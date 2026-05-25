import type { ProfilePreviewData } from "../model/types";

export default function ProfilePreviewPrompts({ prompts }: Pick<ProfilePreviewData, "prompts">) {
    const answeredPrompts = (prompts ?? []).filter(
        (prompt) => prompt.question.trim() && prompt.answer.trim()
    );

    if (answeredPrompts.length === 0) return null;

    return (
        <section className="mt-4">
            <h3 className="mb-2! text-base font-semibold">Prompts</h3>
            <div className="grid gap-2">
                {answeredPrompts.map((prompt) => (
                    <article
                        key={prompt.question}
                        className="rounded-2xl bg-muted/35 p-3"
                    >
                        <p className="text-[0.7rem] font-semibold uppercase leading-4 text-muted-foreground">
                            {prompt.question}
                        </p>
                        <p className="mt-1.5! text-sm leading-5">
                            {prompt.answer}
                        </p>
                    </article>
                ))}
            </div>
        </section>
    );
}