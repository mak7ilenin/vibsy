import { SendIcon } from "lucide-react";
import { useEffect, useState } from "react";

import { Button } from "@/shared/ui/button";
import { Textarea } from "@/shared/ui/textarea";

type MessageInputProps = {
    disabled?: boolean;
    onSend: (content: string) => Promise<void>;
    onTyping?: () => void;
    onStopTyping?: () => void;
};

export default function MessageInput({
    disabled,
    onSend,
    onTyping,
    onStopTyping,
}: MessageInputProps) {
    const [value, setValue] = useState("");
    const messageContent = value.trim();

    useEffect(() => {
        return () => onStopTyping?.();
    }, [onStopTyping]);

    async function handleSend() {
        if (!messageContent || disabled) return;

        try {
            onStopTyping?.();
            await onSend(messageContent);
            setValue("");
        } catch {
            // The caller owns user-facing error handling.
        }
    }

    function handleChange(nextValue: string) {
        setValue(nextValue);

        if (nextValue.trim()) {
            onTyping?.();
            return;
        }

        onStopTyping?.();
    }

    return (
        <div className="shrink-0 border-t border-border/70 bg-background/80 p-3 backdrop-blur">
            <div className="flex items-end gap-2">
                <Textarea
                    value={value}
                    disabled={disabled}
                    rows={1}
                    placeholder="Write a message"
                    className="max-h-32 min-h-9.5 resize-none rounded-2xl bg-muted/40 px-4"
                    onChange={(event) => handleChange(event.target.value)}
                    onKeyDown={(event) => {
                        if (event.key !== "Enter" || event.shiftKey) return;

                        event.preventDefault();
                        void handleSend();
                    }}
                />

                <Button
                    type="button"
                    variant="primary"
                    size="icon"
                    aria-label="Send message"
                    disabled={!messageContent || disabled}
                    onClick={() => void handleSend()}
                >
                    <SendIcon className="size-4" />
                </Button>
            </div>
        </div>
    );
}
