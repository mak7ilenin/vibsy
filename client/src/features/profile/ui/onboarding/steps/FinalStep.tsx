import { Controller } from 'react-hook-form';

import {
    Item,
    ItemMedia,
    ItemContent,
    ItemDescription,
    ItemTitle
} from '@/shared/ui/item';
import {
    Field,
    FieldGroup,
    FieldError,
    FieldLabel,
    FieldDescription,
} from '@/shared/ui/field';
import { Badge } from '@/shared/ui/badge';
import {
    InputGroup,
    InputGroupAddon,
    InputGroupText,
    InputGroupTextarea,
} from '@/shared/ui/input-group';

import { cn } from '@/shared/lib/utils';
import type { OnboardingStepProps } from '@/features/profile/model/types';
import { AvatarInputField } from '../fields/AvatarInputField';

export default function FinalStep({ form }: OnboardingStepProps) {
    return (
        <FieldGroup>
            <Item
                variant="outline"
                className="
                    flex-col-reverse xs:flex-row
                    items-center gap-4 rounded-lg
                    bg-muted/20 p-4
                "
            >
                <ItemMedia className="w-full xs:w-auto">
                    <AvatarInputField />
                </ItemMedia>

                <ItemContent className="gap-2 items-center">
                    <ItemTitle className="text-sm">
                        Upload your avatar
                    </ItemTitle>

                    <ItemDescription className="hidden xs:block max-w-50 text-xs text-center leading-relaxed">
                        Add a profile photo. PNG, JPG, or WEBP works best.
                    </ItemDescription>

                    <Badge variant='secondary'>Optional</Badge>
                </ItemContent>
            </Item>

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
                            <InputGroupAddon align="block-end">
                                <InputGroupText className={cn(fieldState.invalid && 'text-destructive')}>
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
                                id="onb-aboutMe"
                                placeholder="Your hook.."
                                aria-invalid={fieldState.invalid}
                            />
                            <InputGroupAddon align="block-end">
                                <InputGroupText className={cn(fieldState.invalid && 'text-destructive')}>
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
        </FieldGroup>
    )
}
