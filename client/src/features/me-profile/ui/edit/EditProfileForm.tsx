import { useForm, type UseFormReturn } from "react-hook-form";

import { Button } from "@/shared/ui/button";
import { FieldGroup } from "@/shared/ui/field";
import { SheetFooter } from "@/shared/ui/sheet";

import type { Profile } from "@/entities/profile/model/types";

import type { EditProfileFormValues } from "../../model/types";
import { mapProfileToEditFormValues } from "../../lib/mapProfileToEditFormValues";

import type { EditProfileSection } from "./editSections";

import EditPhotoFields from "./sections/EditPhotoFields";
import EditAboutFields from "./sections/EditAboutFields";
import EditPreferencesFields from "./sections/EditPreferencesFields";
import EditLifestyleFields from "./sections/EditLifestyleFields";
import EditInterestsFields from "./sections/EditInterestsFields";
import EditPromptsFields from "./sections/EditPromptsFields";
import EditConversationHookFields from "./sections/EditConversationHookFields";

type EditProfileFormProps = {
    profile: Profile;
    section: EditProfileSection;
    onCancel: () => void;
    onSaved: () => void;
};

export default function EditProfileForm({
    profile,
    section,
    onCancel,
    onSaved,
}: EditProfileFormProps) {
    const form = useForm<EditProfileFormValues>({
        defaultValues: mapProfileToEditFormValues(profile),
    });

    function onSubmit(values: EditProfileFormValues) {
        console.log("Editing section:", section);
        console.log("Values:", values);

        // TODO: add the profile update mutation here.

        onSaved();
    }

    return (
        <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="flex min-h-0 flex-1 flex-col"
        >
            <div className="min-h-0 flex-1 overflow-y-auto pt-6 px-1">
                <FieldGroup>
                    <EditProfileFields section={section} form={form} />
                </FieldGroup>
            </div>

            <SheetFooter className="px-0 mt-4 sm:flex-row sm:justify-end">
                <Button type="button" onClick={onCancel}>
                    Cancel
                </Button>

                <Button variant='primary' type="submit">
                    Save changes
                </Button>
            </SheetFooter>
        </form>
    );
}

function EditProfileFields({
    section,
    form,
}: {
    section: EditProfileSection;
    form: UseFormReturn<EditProfileFormValues>;
}) {
    switch (section) {
        case "photo":
            return <EditPhotoFields form={form} />;

        case "about":
            return <EditAboutFields form={form} />;

        case "conversation-hook":
            return <EditConversationHookFields form={form} />;

        case "preferences":
            return <EditPreferencesFields form={form} />;

        case "lifestyle":
            return <EditLifestyleFields form={form} />;

        case "interests":
            return <EditInterestsFields form={form} />;

        case "prompts":
            return <EditPromptsFields form={form} />;
    }
}
