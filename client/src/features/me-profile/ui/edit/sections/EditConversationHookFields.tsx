import type { UseFormReturn } from "react-hook-form";

import TextareaField from "@/features/profile-onboarding/ui/fields/TextareaField";

import type { EditProfileFormValues } from "../../../model/types";

type EditConversationHookFieldsProps = {
    form: UseFormReturn<EditProfileFormValues>;
};

export default function EditConversationHookFields({
    form,
}: EditConversationHookFieldsProps) {
    return (
        <TextareaField
            form={form}
            name="conversationHook"
            label="Conversation hook"
            description="Give people an easy way to start a chat with you."
            placeholder="Ask me about..."
            maxLength={130}
        />
    );
}
