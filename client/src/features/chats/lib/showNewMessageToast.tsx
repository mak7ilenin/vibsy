import { toast } from "sonner";

import type { NewMessageNotificationParams } from "../model/types";

import NewMessageToast from "../ui/notifications/NewMessageToast";

export function showNewMessageToast({
    sender,
    messageContent,
    onClick,
}: NewMessageNotificationParams) {
    toast.custom((toastId) => (
        <NewMessageToast
            sender={sender}
            messageContent={messageContent}
            onClick={() => {
                toast.dismiss(toastId);
                onClick?.();
            }}
        />
    ));
}
