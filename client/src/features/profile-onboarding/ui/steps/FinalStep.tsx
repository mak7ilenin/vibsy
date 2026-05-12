import { Controller } from 'react-hook-form';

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
import { cn } from '@/shared/lib/utils';

import type { OnboardingStepProps } from '@/features/profile-onboarding/model/types';
import ProfilePhotoField from '../fields/ProfilePhotoField';

type TextareaFieldProps = OnboardingStepProps & {
    name: 'aboutMe' | 'conversationHook';
    label: string;
    placeholder: string;
    description?: string;
    maxLength: number;
}

export default function FinalStep({ form }: OnboardingStepProps) {
    return (
        <FieldGroup>
            <ProfilePhotoField form={form} />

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
        </FieldGroup>
    );
}

function TextareaField({
    form,
    name,
    label,
    description,
    placeholder,
    maxLength
}: TextareaFieldProps) {
    const id = `onb-${name}`;

    return (
        <Controller
            name={name}
            control={form.control}
            render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor={id}>{label}</FieldLabel>

                    {description && (
                        <FieldDescription>{description}</FieldDescription>
                    )}

                    <InputGroup>
                        <InputGroupTextarea
                            {...field}
                            id={id}
                            placeholder={placeholder}
                            aria-invalid={fieldState.invalid}
                        />
                        <InputGroupAddon className='justify-end' align="block-end">
                            <InputGroupText className={cn(
                                'text-xs',
                                fieldState.invalid && 'text-destructive'
                            )}
                            >
                                {field.value?.length || 0}/{maxLength}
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