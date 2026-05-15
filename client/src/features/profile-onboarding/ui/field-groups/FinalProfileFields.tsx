import type { OnboardingStepProps } from "@/features/profile-onboarding/model/types";

import ProfilePhotoField from "../fields/ProfilePhotoField";
import TextareaField from "../fields/TextareaField";

export default function FinalProfileFields({ form }: OnboardingStepProps) {
    return (
        <>
            <ProfilePhotoField form={form} name="pictureUrl" />

            <TextareaField
                form={form}
                name="aboutMe"
                label="About me"
                placeholder="Tell a bit about yourself (hobbies, interests, vibe)"
                maxLength={250}
            />

            <TextareaField
                form={form}
                name="conversationHook"
                label="Conversation hook"
                description="Share something people can ask you about — hobbies, interests, favorite games, or weekend plans."
                placeholder="Your hook.."
                maxLength={130}
            />
        </>
    )
}
