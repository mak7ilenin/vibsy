import { Dialog, DialogContent } from "@/shared/ui/dialog";
import type { ProfilePreviewData, ProfilePreviewContext } from "../model/types";

import ProfilePreviewContent from "./ProfilePreviewContent";
import ProfilePreviewDialogSkeleton from "./ProfilePreviewDialogSkeleton";

type ProfilePreviewDialogProps = {
    isOpen: boolean;
    onOpenChange: (open: boolean) => void;
    isLoading: boolean;
    profile?: ProfilePreviewData;
    context?: ProfilePreviewContext;
    mode: "recommendation" | "public-preview" | "connection";
};

export default function ProfilePreviewDialog({
    isOpen,
    onOpenChange,
    isLoading,
    profile,
    context,
    mode,
}: ProfilePreviewDialogProps) {
    return (
        <Dialog open={isOpen} onOpenChange={onOpenChange}>
            <DialogContent
                className="
                    max-h-[calc(100dvh-2rem)]
                    sm:max-h-[calc(100dvh-6rem)]
                    overflow-hidden p-0
                    sm:max-w-5xl
                    md:w-[min(64rem,calc(100vw-4rem))]
                "
            >
                {isLoading || !profile ? (
                    <ProfilePreviewDialogSkeleton />
                ) : (
                    <ProfilePreviewContent
                        profile={profile}
                        context={context}
                        mode={mode}
                    />
                )}
            </DialogContent>
        </Dialog>
    );
}
