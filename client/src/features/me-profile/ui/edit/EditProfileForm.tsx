import { useForm } from "react-hook-form";

import { Button } from "@/shared/ui/button";
import { FieldGroup } from "@/shared/ui/field";
import { SheetFooter } from "@/shared/ui/sheet";

import type { Profile } from "@/entities/profile/model/types";
import type { PatchProfileRequest, PatchBioRequest } from "@/entities/profile/model/dto";

import type { EditProfileFormValues } from "../../model/types";
import { mapProfileToEditFormValues } from "../../lib/mappers";
import { usePatchProfile, usePatchBio } from "@/features/me-profile/api/mutations";

import type { EditProfileSection } from "./editSections";
import EditProfileFields from "./EditProfileFields";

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

    const patchProfileMutation = usePatchProfile();
    const patchBioMutation = usePatchBio();

    const isSaving =
        patchProfileMutation.isPending || patchBioMutation.isPending;

    async function onSubmit(values: EditProfileFormValues) {
        switch (section) {
            case "about": {
                const payload: PatchProfileRequest = {
                    firstName: values.firstName,
                    aboutMe: values.aboutMe,
                    gender: values.gender,
                    birthDate: values.birthDate,
                    location: values.location.name,
                    latitude: values.location.latitude,
                    longitude: values.location.longitude,
                };

                await patchProfileMutation.mutateAsync(payload);

                onSaved();
                break;
            }

            case "preferences": {
                const bioPayload: PatchBioRequest = {
                    lookingFor: values.lookingFor,
                    relationshipType: values.relationshipType,
                    lookingForAgeMin: values.ageRange[0],
                    lookingForAgeMax: values.ageRange[1],
                }

                await patchProfileMutation.mutateAsync({
                    maxRadiusKm: values.maxRadiusKm
                });
                await patchBioMutation.mutateAsync(bioPayload);

                onSaved();
                break;
            }

            case "lifestyle": {
                const payload: PatchBioRequest = {
                    vibe: values.vibe,
                    cortisol: values.cortisol,
                    smoking: values.smoking,
                    drinking: values.drinking,
                    activityLevel: values.activityLevel,
                    sleepSchedule: values.sleepSchedule,
                };

                await patchBioMutation.mutateAsync(payload);

                onSaved();
                break;
            }

            case "conversation-hook": {
                await patchBioMutation.mutateAsync({
                    conversationHook: values.conversationHook
                });

                onSaved();
                break;
            }

            case "interests": {
                await patchBioMutation.mutateAsync({
                    interests: values.interests
                });

                onSaved();
                break;
            }

            case "prompts": {
                await patchBioMutation.mutateAsync({
                    prompts: values.prompts
                });

                onSaved();
                break;
            }

            case "photo": {
                await patchProfileMutation.mutateAsync({
                    pictureUrl: values.avatar
                });

                onSaved();
                break;
            }

            default:
                break;
        }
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
                <Button
                    type="button"
                    onClick={onCancel}
                    disabled={isSaving}
                >
                    Cancel
                </Button>

                <Button
                    variant='primary'
                    type="submit"
                    disabled={isSaving}
                >
                    {isSaving ? "Saving..." : "Save changes"}
                </Button>
            </SheetFooter>
        </form>
    );
}
