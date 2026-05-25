type ProfilePreviewWhyMatchProps = {
    reasons?: string[];
};

export default function ProfilePreviewWhyMatch({
    reasons,
}: ProfilePreviewWhyMatchProps) {
    if (!reasons) return null;

    const reasonText =
        reasons && reasons.length > 0
            ? reasons.slice(0, 3).join(" ")
            : "You both seem to match around warm energy, active lifestyle, and easygoing conversation.";

    return (
        <section className="mt-4 rounded-2xl bg-muted/35 p-4">
            <p className="mb-1.5! text-sm font-semibold">
                Why this could work
            </p>

            <p className="mt-1 text-sm leading-5 text-muted-foreground">
                {reasonText}
            </p>
        </section>
    );
}
