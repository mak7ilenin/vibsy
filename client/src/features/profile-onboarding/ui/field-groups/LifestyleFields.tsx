import {
    type FieldValues,
    type Path,
    type UseFormReturn,
} from "react-hook-form";
import SelectField from "../fields/SelectField";

type LifestyleFieldsProps<TValues extends FieldValues> = {
    form: UseFormReturn<TValues>;
};

export default function LifestyleFields<TValues extends FieldValues>({
    form,
}: LifestyleFieldsProps<TValues>) {
    return (
        <>
            <div className="grid grid-cols-1 gap-4 xs:grid-cols-2">
                <SelectField
                    form={form}
                    name={"smoking" as Path<TValues>}
                    label="Smoking"
                    placeholder="Do you smoke?"
                    items={[
                        { value: "no", label: "🚭 Hell nah" },
                        { value: "yes", label: "🚬 Yep" },
                        { value: "sometimes", label: "🤫 Sometimes" },
                    ]}
                />

                <SelectField
                    form={form}
                    name={"drinking" as Path<TValues>}
                    label="Drinking"
                    placeholder="How about alcohol?"
                    items={[
                        { value: "no", label: "🤮 Naahh.." },
                        { value: "yes", label: "🍺 Hell yeah!" },
                        { value: "occasionally", label: "🤏 Occasionally" },
                    ]}
                />
            </div>

            <SelectField
                form={form}
                name={"activityLevel" as Path<TValues>}
                label="Activity"
                placeholder="How active are you?"
                items={[
                    { value: "low", label: "🛋️ Mostly chill" },
                    { value: "moderate", label: "🚶‍♂️ Kinda active" },
                    { value: "high", label: "🏃 Always on the move" },
                ]}
            />

            <SelectField
                form={form}
                name={"sleepSchedule" as Path<TValues>}
                label="Sleep habits"
                placeholder="When are you usually up?"
                items={[
                    { value: "early_bird", label: "🌅 Up with the sun" },
                    { value: "night_owl", label: "🌙 I live at night" },
                    { value: "flexible", label: "🔄 Sleep is optional" },
                ]}
            />
        </>
    )
}
