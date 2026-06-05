import { SendIcon } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { Button } from "@/shared/ui/button";
import { Textarea } from "@/shared/ui/textarea";

type MessageInputProps = {
    disabled?: boolean;
    placeholder?: string;
    onSend: (content: string) => Promise<void>;
    onTyping?: () => void;
    onStopTyping?: () => void;
};

const STOP_TYPING_DELAY_MS = 1500;

export default function MessageInput({
    disabled,
    placeholder = "Write a message",
    onSend,
    onTyping,
    onStopTyping,
}: MessageInputProps) {
    const [value, setValue] = useState("");
    const isTypingRef = useRef(false);
    const stopTypingTimerRef = useRef<number | null>(null);

    const messageContent = value.trim();

    useEffect(() => {
        return () => {
            if (stopTypingTimerRef.current) {
                window.clearTimeout(stopTypingTimerRef.current);
            }

            if (isTypingRef.current) {
                onStopTyping?.();
            }
        };
    }, [onStopTyping]);

    function stopTypingLater() {
        if (stopTypingTimerRef.current) {
            window.clearTimeout(stopTypingTimerRef.current);
        }

        stopTypingTimerRef.current = window.setTimeout(() => {
            if (!isTypingRef.current) return;

            isTypingRef.current = false;
            onStopTyping?.();
        }, STOP_TYPING_DELAY_MS);
    }

    function handleChange(nextValue: string) {
        setValue(nextValue);

        if (disabled) return;

        if (!nextValue.trim()) {
            if (stopTypingTimerRef.current) {
                window.clearTimeout(stopTypingTimerRef.current);
            }

            if (isTypingRef.current) {
                isTypingRef.current = false;
                onStopTyping?.();
            }

            return;
        }

        if (!isTypingRef.current) {
            isTypingRef.current = true;
            onTyping?.();
        }

        stopTypingLater();
    }

    async function handleSend() {
        if (!messageContent || disabled) return;

        try {
            if (stopTypingTimerRef.current) {
                window.clearTimeout(stopTypingTimerRef.current);
            }

            if (isTypingRef.current) {
                isTypingRef.current = false;
                onStopTyping?.();
            }

            await onSend(messageContent);
            setValue("");
        } catch {
            // Keep the message in the input so the user can retry.
            // Error toast is handled by the parent.
        }
    }

    return (
        <div className="shrink-0 border-t border-border/70 bg-background/80 p-3 backdrop-blur">
            <div className="flex items-end gap-2">
                <Textarea
                    value={value}
                    disabled={disabled}
                    rows={1}
                    placeholder={placeholder}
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
