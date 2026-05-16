import { PencilIcon } from "lucide-react";

import { Button } from "@/shared/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/card";
import { cn } from "@/shared/lib/utils";

type SectionCardProps = {
    title: string;
    children: React.ReactNode;
    className?: string;
    onEdit?: () => void;
};

export default function SectionCard({
    title,
    children,
    className,
    onEdit,
}: SectionCardProps) {
    return (
        <Card className={cn("h-fit rounded-3xl gap-2", className)}>
            <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-base">{title}</CardTitle>

                {onEdit && (
                    <Button
                        type="button"
                        size="icon"
                        variant="ghost"
                        className="size-8"
                        onClick={onEdit}
                    >
                        <PencilIcon className="size-4" />
                    </Button>
                )}
            </CardHeader>

            <CardContent>{children}</CardContent>
        </Card>
    );
}