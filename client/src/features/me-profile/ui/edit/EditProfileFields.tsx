import { type UseFormReturn } from "react-hook-form";

import EditPhotoFields from "./sections/EditPhotoFields";
import EditAboutFields from "./sections/EditAboutFields";
import EditPreferencesFields from "./sections/EditPreferencesFields";
import EditLifestyleFields from "./sections/EditLifestyleFields";
import EditInterestsFields from "./sections/EditInterestsFields";
import EditPromptsFields from "./sections/EditPromptsFields";
import EditConversationHookFields from "./sections/EditConversationHookFields";

import type { EditProfileFormValues } from "../../model/types";
import type { EditProfileSection } from "./editSections";

type EditProfileFieldsProps = {
    section: EditProfileSection;
    form: UseFormReturn<EditProfileFormValues>;
}

export default function EditProfileFields({
    section,
    form,
}: EditProfileFieldsProps) {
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