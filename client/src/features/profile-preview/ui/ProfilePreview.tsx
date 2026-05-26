import { useEffect } from "react";
import { toast } from "sonner";

import type { ProfilePreviewContext } from "../model/types";
import type { Profile } from "@/entities/profile/model/types";
import { useProfilePreview } from "../api/queries";

import ProfilePreviewDialog from "./ProfilePreviewDialog";

type ProfilePreviewProps = {
    isOpen: boolean;
    onOpenChange: (open: boolean) => void;
    profileId: Profile["id"] | null;
    context?: ProfilePreviewContext;
    mode: "recommendation" | "public-preview" | "connection";
};

export default function ProfilePreview({
    isOpen,
    onOpenChange,
    profileId,
    context,
    mode,
}: ProfilePreviewProps) {
    const profileQuery = useProfilePreview(isOpen ? profileId : null);

    useEffect(() => {
        if (profileQuery.isError) {
            toast.error("Could not load profile preview");
            onOpenChange(false);
        }
    }, [profileQuery.isError, onOpenChange]);

    return (
        <ProfilePreviewDialog
            isOpen={isOpen}
            onOpenChange={onOpenChange}
            isLoading={isOpen && profileQuery.isPending}
            profile={profileQuery.data}
            context={context}
            mode={mode}
        />
    );
}
