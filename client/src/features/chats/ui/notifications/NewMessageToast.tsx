import ProfileAvatar from "@/entities/profile/ui/ProfileAvatar";
import type { NewMessageNotificationParams } from "../../model/types";

export default function NewMessageToast({
    sender,
    messageContent,
    onClick,
}: NewMessageNotificationParams) {
    const senderName = sender.firstName || `User #${sender.id}`;

    return (
        <button
            type="button"
            className="
                flex w-full max-w-sm items-start gap-3 rounded-lg border border-border
                bg-background p-3 text-left shadow-lg transition-colors hover:bg-muted/60
                focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring
            "
            onClick={onClick}
        >
            <ProfileAvatar
                src={sender.pictureUrl}
                firstName={senderName}
                gender={sender.gender}
                online={sender.online}
                size="default"
            />

            <span className="min-w-0 flex-1">
                <span className="block text-xs font-medium uppercase tracking-[0.12em] text-muted-foreground">
                    New message
                </span>
                <span className="mt-0.5 block truncate text-sm font-semibold text-foreground">
                    {senderName}
                </span>
                <span className="mt-1 block max-h-10 overflow-hidden text-sm leading-5 text-muted-foreground">
                    {messageContent}
                </span>
            </span>
        </button>
    );
}
