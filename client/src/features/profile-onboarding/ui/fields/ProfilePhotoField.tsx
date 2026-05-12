import { useState, useEffect, useRef } from "react";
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

import type { OnboardingStepProps } from "@/features/profile-onboarding/model/types";
import { cn } from "@/shared/lib/utils";

import CropImageDialog from "@/features/profile-onboarding/ui/CropImageDialog";

type ProfilePhotoFieldProps = OnboardingStepProps;
type FileInputFieldProps = { onUpload: (file: File | null) => void }

function revokeBlobUrl(url: string | null) {
    if (url?.startsWith("blob:")) {
        URL.revokeObjectURL(url);
    }
}

export default function ProfilePhotoField({ form }: ProfilePhotoFieldProps) {
    const [isOpenDialog, setIsOpenDialog] = useState(false);
    const [imageUrl, setImageUrl] = useState<string | null>(null);
    const [preview, setPreview] = useState<string | null>(null);

    const imageUrlRef = useRef<string | null>(null);
    const previewRef = useRef<string | null>(null);

    useEffect(() => {
        imageUrlRef.current = imageUrl;
    }, [imageUrl]);

    useEffect(() => {
        previewRef.current = preview;
    }, [preview]);

    useEffect(() => {
        return () => {
            revokeBlobUrl(imageUrlRef.current);
            revokeBlobUrl(previewRef.current);
        };
    }, []);

    function onUpload(file: File | null) {
        if (!file) return;

        const url = URL.createObjectURL(file);

        revokeBlobUrl(imageUrl);
        revokeBlobUrl(preview);

        setImageUrl(url);
        setPreview(null);
        setIsOpenDialog(true);
    }

    function handleCropComplete(_file: File, previewUrl: string) {
        revokeBlobUrl(preview);

        setPreview(previewUrl);
        setIsOpenDialog(false);

        // TODO: upload picture to the server and store the real uploaded URL instead.
        // form.setValue("pictureUrl", previewUrl, {
        //     shouldDirty: true,
        //     shouldTouch: true,
        //     shouldValidate: true,
        // });
    }

    function removePhoto() {
        revokeBlobUrl(imageUrl);
        revokeBlobUrl(preview);

        setImageUrl(null);
        setPreview(null);
        setIsOpenDialog(false);

        imageUrlRef.current = null;
        previewRef.current = null;

        form.setValue("pictureUrl", "", {
            shouldDirty: true,
            shouldTouch: true,
            shouldValidate: true,
        });
    }

    return (
        <>
            {imageUrl && (
                <CropImageDialog
                    url={imageUrl}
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
                        'relative mx-auto xs:w-auto',
                        !preview && 'w-full'
                    )}
                >
                    {preview ? (
                        <>
                            <button
                                type="button"
                                onClick={() => setIsOpenDialog(true)}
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
                                    ps-0.5 rounded-bl-lg bg-background/50 text-muted-foreground
                                    transition hover:text-destructive hover:bg-background/90
                                "
                            >
                                <XIcon size={15} />
                            </button>
                        </>
                    ) : (
                        <FileInputField onUpload={onUpload} />
                    )}
                </ItemMedia>

                <ItemContent className="gap-2 items-center">
                    <ItemTitle className="text-sm">
                        {preview ? "Edit your photo" : "Upload your photo"}
                    </ItemTitle>

                    <ItemDescription className="max-w-52 text-center text-xs leading-relaxed">
                        {preview
                            ? "Click the image to adjust the crop, or remove it and choose another."
                            : "Add a profile photo. PNG, JPG, or WEBP works best."}
                    </ItemDescription>

                    <Badge variant="secondary">{preview ? "Selected" : "Optional"}</Badge>
                </ItemContent>
            </Item>
        </>
    );
}

function FileInputField({ onUpload }: FileInputFieldProps) {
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
                id='onb-avatar'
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