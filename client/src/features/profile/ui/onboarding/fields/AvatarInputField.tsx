import { Upload } from "lucide-react";

import { Input } from "@/shared/ui/input";
import { Label } from "@/shared/ui/label";
import { AnimatedDashedBorder } from "@/features/profile/ui/AnimatedDashedBorder";

type AvatarFileInputProps = {
    onChange?: (file: File | null) => void;
};

export function AvatarInputField({
    onChange,
}: AvatarFileInputProps) {
    return (
        <Label
            htmlFor='onb-avatar'
            className="
                h-20 w-full xs:size-26
                group relative cursor-pointer
                flex items-center justify-center
                rounded-2xl bg-muted/20 text-muted-foreground
                transition hover:text-primary
            "
        >
            <AnimatedDashedBorder />
            <Upload strokeWidth={1.5} size={28} />

            <Input
                id='onb-avatar'
                type="file"
                accept="image/*"
                className="sr-only"
                onChange={(e) => {
                    onChange?.(e.target.files?.[0] ?? null);
                }}
            />
        </Label>
    );
}