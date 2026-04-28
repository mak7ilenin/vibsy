import { Controller } from "react-hook-form";

import {
    Field,
    FieldGroup,
    FieldLabel,
    FieldError,
} from "@/shared/ui/field";
import {
    Select,
    SelectContent,
    SelectTrigger,
    SelectValue,
    SelectItem,
} from "@/shared/ui/select";

import type { OnboardingStepProps } from '@/features/profile/model/types'

export default function LifestyleStep({ form }: OnboardingStepProps) {
    return (
        <FieldGroup>
            <div className="grid grid-cols-1 gap-4 xs:grid-cols-2">
                <Controller
                    name="smoking"
                    control={form.control}
                    render={({ field, fieldState }) => (
                        <Field data-invalid={fieldState.invalid}>
                            <FieldLabel>Smoking</FieldLabel>

                            <Select
                                value={field.value ?? ''}
                                onValueChange={field.onChange}
                            >
                                <SelectTrigger aria-invalid={fieldState.invalid}>
                                    <SelectValue placeholder="Do you smoke?" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="no">🚭 Hell nah</SelectItem>
                                    <SelectItem value="yes">🚬 Yep</SelectItem>
                                    <SelectItem value="sometimes">🤫 Sometimes</SelectItem>
                                </SelectContent>
                            </Select>

                            {fieldState.error && (
                                <FieldError errors={[fieldState.error]} />
                            )}
                        </Field>
                    )}
                />

                <Controller
                    name="drinking"
                    control={form.control}
                    render={({ field, fieldState }) => (
                        <Field data-invalid={fieldState.invalid}>
                            <FieldLabel>Drinking</FieldLabel>

                            <Select
                                value={field.value ?? ''}
                                onValueChange={field.onChange}
                            >
                                <SelectTrigger aria-invalid={fieldState.invalid}>
                                    <SelectValue placeholder="How about alcohol?" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="no">🤮 Naahh..</SelectItem>
                                    <SelectItem value="yes">🍺 Hell yeah!</SelectItem>
                                    <SelectItem value="occasionally">🤏 Occasionally</SelectItem>
                                </SelectContent>
                            </Select>

                            {fieldState.error && (
                                <FieldError errors={[fieldState.error]} />
                            )}
                        </Field>
                    )}
                />
            </div>

            <Controller
                name="activityLevel"
                control={form.control}
                render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                        <FieldLabel>Activity</FieldLabel>

                        <Select
                            value={field.value ?? ''}
                            onValueChange={field.onChange}
                        >
                            <SelectTrigger aria-invalid={fieldState.invalid}>
                                <SelectValue placeholder="How active are you?" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectContent>
                                    <SelectItem value="low">🛋️ Mostly chill</SelectItem>
                                    <SelectItem value="moderate">🚶‍♂️ Kinda active</SelectItem>
                                    <SelectItem value="high">🏃 Always on the move</SelectItem>
                                </SelectContent>
                            </SelectContent>
                        </Select>

                        {fieldState.error && (
                            <FieldError errors={[fieldState.error]} />
                        )}
                    </Field>
                )}
            />

            <Controller
                name="sleepSchedule"
                control={form.control}
                render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                        <FieldLabel>Sleep habits</FieldLabel>

                        <Select
                            value={field.value ?? ''}
                            onValueChange={field.onChange}
                        >
                            <SelectTrigger aria-invalid={fieldState.invalid}>
                                <SelectValue placeholder="When are you usually up?" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectContent>
                                    <SelectItem value="early_bird">🌅 Up with the sun</SelectItem>
                                    <SelectItem value="night_owl">🌙 I live at night</SelectItem>
                                    <SelectItem value="flexible">🔄 Sleep is optional</SelectItem>
                                </SelectContent>
                            </SelectContent>
                        </Select>

                        {fieldState.error && (
                            <FieldError errors={[fieldState.error]} />
                        )}
                    </Field>
                )}
            />
        </FieldGroup>
    )
}
