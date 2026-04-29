import { Controller } from 'react-hook-form';
import { cn } from '@/shared/lib/utils';

import {
    Field,
    FieldGroup,
    FieldError,
    FieldLabel,
    FieldDescription,
} from '@/shared/ui/field';
import {
    InputGroup,
    InputGroupAddon,
    InputGroupText,
    InputGroupTextarea,
} from '@/shared/ui/input-group';

import type { OnboardingStepProps } from '@/features/profile/model/types';

import ProfilePhotoField from '../fields/ProfilePhotoField';

export default function FinalStep({ form }: OnboardingStepProps) {
    return (
        <FieldGroup>
            <ProfilePhotoField form={form} />
            <AboutMeField form={form} />
            <ConversationHookField form={form} />
        </FieldGroup>
    );
}

function AboutMeField({ form }: OnboardingStepProps) {
    return (
        <Controller
            name='aboutMe'
            control={form.control}
            render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="onb-aboutMe">About me</FieldLabel>

                    <InputGroup>
                        <InputGroupTextarea
                            {...field}
                            id="onb-aboutMe"
                            placeholder="Tell a bit about yourself (hobbies, interests, vibe)"
                            aria-invalid={fieldState.invalid}
                        />
                        <InputGroupAddon className='justify-end' align="block-end">
                            <InputGroupText className={cn(
                                'text-xs',
                                fieldState.invalid && 'text-destructive'
                            )}
                            >
                                {field.value?.length || 0}/250
                            </InputGroupText>
                        </InputGroupAddon>
                    </InputGroup>

                    {fieldState.error && (
                        <FieldError errors={[fieldState.error]} />
                    )}
                </Field>
            )}
        />
    );
}

function ConversationHookField({ form }: OnboardingStepProps) {
    return (
        <Controller
            name='conversationHook'
            control={form.control}
            render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="onb-conversationHook">
                        Conversation hook
                    </FieldLabel>

                    <FieldDescription>
                        Share something people can ask you about — hobbies, interests, favorite games, or weekend plans.
                    </FieldDescription>

                    <InputGroup>
                        <InputGroupTextarea
                            {...field}
                            id="onb-conversationHook"
                            placeholder="Your hook.."
                            aria-invalid={fieldState.invalid}
                        />
                        <InputGroupAddon className='justify-end' align="block-end">
                            <InputGroupText className={cn(
                                'text-xs',
                                fieldState.invalid && 'text-destructive'
                            )}>
                                {field.value?.length || 0}/130
                            </InputGroupText>
                        </InputGroupAddon>
                    </InputGroup>

                    {fieldState.error && (
                        <FieldError errors={[fieldState.error]} />
                    )}
                </Field>
            )}
        />
    );
}