import {
    type FieldValues,
    type Path,
    type UseFormReturn,
} from "react-hook-form";

import SelectField from "../fields/SelectField";
import CortisolField from '../fields/CortisolField';

type VibeFieldsProps<TValues extends FieldValues> = {
    form: UseFormReturn<TValues>;
};

export default function VibeFields<TValues extends FieldValues>({
    form,
}: VibeFieldsProps<TValues>) {
    return (
        <>
            <SelectField
                form={form}
                name={"vibe" as Path<TValues>}
                label="Vibe"
                placeholder="What's your vibe"
                items={[
                    { value: "locked_in", label: "🐐 Locked in" },
                    { value: "romantic", label: "❤️ Romantic" },
                    { value: "yapper", label: "🗣️ Yapper" },
                    { value: "nonchalant", label: "🥶 Nonchalant" },
                    { value: "main_character", label: "😎 Main Character" },
                    { value: "nerd", label: "🤓 Nerd" },
                ]}
            />

            <CortisolField form={form} name={"cortisol" as Path<TValues>} />
        </>
    )
}
