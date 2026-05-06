import { useRef } from "react";

import { type CropperRef, Cropper } from 'react-advanced-cropper';
import 'react-advanced-cropper/dist/style.css'

import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/shared/ui/dialog";
import { Button } from "@/shared/ui/button";

type CropImageDialogProps = {
    url: string;
    isOpen: boolean;
    onOpenChange: (open: boolean) => void;
    onComplete: (file: File, previewUrl: string) => void;
};

export default function CropImageDialog({
    url,
    isOpen,
    onOpenChange,
    onComplete,
}: CropImageDialogProps) {
    const cropperRef = useRef<CropperRef>(null);

    async function onCropComplete() {
        const canvas = cropperRef.current?.getCanvas();
        if (!canvas) return;

        const blob = await new Promise<Blob | null>((resolve) =>
            canvas.toBlob(resolve, "image/jpeg", 0.95)
        );

        if (!blob) return;

        const file = new File([blob], "profile-photo.jpeg", {
            type: "image/jpeg",
        });

        const previewUrl = URL.createObjectURL(blob);

        onComplete(file, previewUrl);
    }

    return (
        <Dialog onOpenChange={onOpenChange} open={isOpen}>
            <DialogContent
                showCloseButton={false}
                className="w-[calc(100vw-3rem)] sm:max-w-xl"
            >

                <DialogHeader>
                    <DialogTitle>Adjust your photo</DialogTitle>

                    <DialogDescription>
                        Choose the part of the image that will appear on your profile card.
                    </DialogDescription>
                </DialogHeader>

                <div className="relative w-full aspect-4/5 overflow-hidden rounded-lg bg-black/30 sm:aspect-16/10">
                    <Cropper
                        src={url}
                        ref={cropperRef}
                        className="size-full"
                        canvas={true}
                        stencilProps={{
                            aspectRatio: 4 / 5,
                            movable: true,
                            resizable: true,
                            grid: true,
                        }}
                    />
                </div>

                <DialogFooter>
                    <DialogClose asChild>
                        <Button variant='secondary'>Close</Button>
                    </DialogClose>

                    <Button variant='primary' onClick={onCropComplete}>
                        Use photo
                    </Button>
                </DialogFooter>

            </DialogContent>
        </Dialog>
    )
}
