import { useState, useEffect, useRef } from "react";
import {
    type FieldValues,
    type Path,
    type PathValue,
    type UseFormReturn,
} from "react-hook-form";
import { XIcon, Upload } from "lucide-react";

import {
    Item,
    ItemMedia,
    ItemContent,
    ItemDescription,
    ItemTitle,
} from "@/shared/ui/item";
import { Badge } from "@/shared/ui/badge";
import { Input } from "@/shared/ui/input";
import { Label } from "@/shared/ui/label";
import { cn } from "@/shared/lib/utils";

import CropImageDialog from "@/features/profile-onboarding/ui/CropImageDialog";

type ProfilePhotoFieldProps<TValues extends FieldValues> = {
    form: UseFormReturn<TValues>;
    name: Path<TValues>;
    inputId?: string;
};

type FileInputFieldProps = {
    inputId: string;
    onUpload: (file: File | null) => void;
};

function revokeBlobUrl(url: string | null) {
    if (url?.startsWith("blob:")) {
        URL.revokeObjectURL(url);
    }
}

export default function ProfilePhotoField<TValues extends FieldValues>({
    form,
    name,
    inputId = "profile-photo",
}: ProfilePhotoFieldProps<TValues>) {
    const [isOpenDialog, setIsOpenDialog] = useState(false);
    const [cropSourceUrl, setCropSourceUrl] = useState<string | null>(null);
    const [preview, setPreview] = useState<string | null>(() => {
        const currentValue = form.getValues(name);

        return typeof currentValue === "string" && currentValue
            ? currentValue
            : null;
    });

    const cropSourceUrlRef = useRef<string | null>(null);
    const previewRef = useRef<string | null>(null);

    useEffect(() => {
        cropSourceUrlRef.current = cropSourceUrl;
    }, [cropSourceUrl]);

    useEffect(() => {
        previewRef.current = preview;
    }, [preview]);

    useEffect(() => {
        return () => {
            revokeBlobUrl(cropSourceUrlRef.current);
            revokeBlobUrl(previewRef.current);
        };
    }, []);

    function setPhotoValue(value: string) {
        form.setValue(name, value as PathValue<TValues, Path<TValues>>, {
            shouldDirty: true,
            shouldTouch: true,
            shouldValidate: true,
        });
    }

    function onUpload(file: File | null) {
        if (!file) return;

        const url = URL.createObjectURL(file);

        revokeBlobUrl(cropSourceUrl);
        revokeBlobUrl(preview);

        setCropSourceUrl(url);
        setPreview(null);
        setIsOpenDialog(true);
    }

    function handleCropComplete(_file: File, previewUrl: string) {
        revokeBlobUrl(preview);
        revokeBlobUrl(cropSourceUrl);

        setPreview(previewUrl);
        setCropSourceUrl(previewUrl);
        setIsOpenDialog(false);

        // TODO: upload picture to the server and store the real uploaded URL instead.
        setPhotoValue(previewUrl);
    }

    function removePhoto() {
        revokeBlobUrl(cropSourceUrl);
        revokeBlobUrl(preview);

        setCropSourceUrl(null);
        setPreview(null);
        setIsOpenDialog(false);

        cropSourceUrlRef.current = null;
        previewRef.current = null;

        setPhotoValue("");
    }

    function openCropDialog() {
        if (!preview) return;

        setCropSourceUrl(preview);
        setIsOpenDialog(true);
    }

    return (
        <>
            {cropSourceUrl && (
                <CropImageDialog
                    url={cropSourceUrl}
                    isOpen={isOpenDialog}
                    onOpenChange={setIsOpenDialog}
                    onComplete={handleCropComplete}
                />
            )}

            <Item
                variant="outline"
                className="
                    flex-col-reverse xs:flex-row
                    items-center gap-4 rounded-lg
                    bg-muted/20 p-4
                "
            >
                <ItemMedia
                    className={cn(
                        "relative mx-auto xs:w-auto",
                        !preview && "w-full"
                    )}
                >
                    {preview ? (
                        <>
                            <button
                                type="button"
                                onClick={openCropDialog}
                                className="
                                    group/preview relative mx-auto block
                                    aspect-4/5 w-32 overflow-hidden rounded-lg
                                    xs:w-24
                                "
                            >
                                <img
                                    src={preview}
                                    alt="Profile picture"
                                    className="size-full object-cover"
                                />

                                <span
                                    className="
                                        absolute inset-0 grid place-items-center
                                        bg-black/35 text-xs font-medium text-white
                                        opacity-0 transition group-hover/preview:opacity-100
                                    "
                                >
                                    Edit
                                </span>
                            </button>

                            <button
                                type="button"
                                onClick={removePhoto}
                                className="
                                    absolute right-0 top-0 grid size-5 place-items-center
                                    rounded-bl-lg bg-background/50 ps-0.5 text-muted-foreground
                                    transition hover:bg-background/90 hover:text-destructive
                                "
                            >
                                <XIcon size={15} />
                            </button>
                        </>
                    ) : (
                        <FileInputField inputId={inputId} onUpload={onUpload} />
                    )}
                </ItemMedia>

                <ItemContent className="items-center gap-2">
                    <ItemTitle className="text-sm">
                        {preview ? "Edit your photo" : "Upload your photo"}
                    </ItemTitle>

                    <ItemDescription className="max-w-52 text-center text-xs leading-relaxed">
                        {preview
                            ? "Click the image to adjust the crop, or remove it and choose another."
                            : "Add a profile photo. PNG, JPG, or WEBP works best."}
                    </ItemDescription>

                    <Badge variant="secondary">
                        {preview ? "Selected" : "Optional"}
                    </Badge>
                </ItemContent>
            </Item>
        </>
    );
}

function FileInputField({ inputId, onUpload }: FileInputFieldProps) {
    return (
        <Label
            htmlFor={inputId}
            className="
                h-20 w-full xs:size-26
                group relative flex cursor-pointer
                items-center justify-center rounded-2xl
                bg-muted/20 text-muted-foreground
                transition hover:text-primary
            "
        >
            <svg
                className="pointer-events-none absolute inset-0 size-full"
                fill="none"
                aria-hidden="true"
            >
                <rect
                    x="1"
                    y="1"
                    width="calc(100% - 2px)"
                    height="calc(100% - 2px)"
                    rx={16}
                    vectorEffect="non-scaling-stroke"
                    className="
                        stroke-muted-foreground/50 stroke-2
                        [stroke-dasharray:6_6]
                        group-hover:stroke-primary
                        group-hover:animate-[dash_700ms_linear_infinite]
                    "
                />
            </svg>

            <Upload strokeWidth={1.5} size={28} />

            <Input
                id={inputId}
                type="file"
                accept="image/*"
                className="sr-only"
                onChange={(e) => {
                    onUpload(e.target.files?.[0] ?? null);
                    e.target.value = "";
                }}
            />
        </Label>
    );
}
