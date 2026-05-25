import { toast } from "sonner";

import type { ProfilePreviewContext } from "../model/types";
import type { Profile } from "@/entities/profile/model/types";
import { useProfilePreview } from "../api/queries";

import ProfilePreviewDialogSkeleton from "./ProfilePreviewDialogSkeleton";
import ProfilePreviewDialog from "./ProfilePreviewDialog";

type ProfilePreviewProps = {
    isOpen: boolean;
    onOpenChange: (open: boolean) => void;
    profileId: Profile["id"];
    context?: ProfilePreviewContext;
    mode: "recommendation" | "public-preview";
};

export default function ProfilePreview({
    isOpen,
    onOpenChange,
    profileId,
    context,
    mode,
}: ProfilePreviewProps) {
    const profileQuery = useProfilePreview(profileId);

    if (profileQuery.isPending) {
        return <ProfilePreviewDialogSkeleton />;
    }

    if (profileQuery.isError) {
        toast.error('Could not load profile preview')
        return;
    }

    return (
        <ProfilePreviewDialog
            isOpen={isOpen}
            onOpenChange={onOpenChange}
            profile={profileQuery.data}
            context={context}
            mode={mode}
        />
    );
}
