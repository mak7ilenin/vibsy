export default function ProfilePreviewConversationHook({ value }: { value?: string }) {
    const hook = value?.trim();

    if (!hook) return null;

    return (
        <section className="mt-4 rounded-2xl border border-primary/20 bg-primary/10 p-4">
            <p className="mb-1.5! text-xs font-semibold uppercase text-primary">
                Conversation starter
            </p>
            <p className="text-sm leading-5">{hook}</p>
        </section>
    );
}