import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetHeader,
    SheetTitle,
} from "@/shared/ui/sheet";

import type { Profile } from "@/entities/profile/model/types";

import EditProfileForm from "./EditProfileForm";
import type { EditProfileSection } from "./editSections";
import {
    editProfileSectionDescriptions,
    editProfileSectionTitles,
} from "./editSections";

type EditProfileSheetProps = {
    profile: Profile;
    section: EditProfileSection | null;
    open: boolean;
    onOpenChange: (open: boolean) => void;
};

export default function EditProfileSheet({
    profile,
    section,
    open,
    onOpenChange,
}: EditProfileSheetProps) {
    if (!section) return null;

    return (
        <Sheet open={open} onOpenChange={onOpenChange}>
            <SheetContent 
            className="
            flex flex-col
            h-full w-full max-w-full px-6 
            data-[side=right]:w-full data-[side=right]:max-w-full 
            sm:max-w-md data-[side=right]:sm:max-w-md sm:data-[side=right]:max-w-md
            "
            >
                <SheetHeader className="mt-10 shrink-0 p-0">
                    <SheetTitle className="font-bold">
                        {editProfileSectionTitles[section]}
                    </SheetTitle>
                    <SheetDescription>
                        {editProfileSectionDescriptions[section]}
                    </SheetDescription>
                </SheetHeader>

                <EditProfileForm
                    profile={profile}
                    section={section}
                    onCancel={() => onOpenChange(false)}
                    onSaved={() => onOpenChange(false)}
                />
            </SheetContent>
        </Sheet>
    );
}
