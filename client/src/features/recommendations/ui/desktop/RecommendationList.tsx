import { DotIcon } from "lucide-react";
import { cn } from "@/shared/lib/utils";

import {
    Item,
    ItemActions,
    ItemContent,
    ItemDescription,
    ItemMedia,
    ItemTitle,
} from "@/shared/ui/item";
import { Card, CardHeader, CardContent, CardTitle } from "@/shared/ui/card";
import { ScrollArea } from "@/shared/ui/scroll-area";
import { Button } from "@/shared/ui/button";

import type { RecommendationListItem } from '@/features/recommendations/model/types';

import ProfileAvatar from "@/entities/profile/ui/ProfileAvatar";
import RecommendationListSkeleton from "./RecommendationListSkeleton";
import { formatDistanceKm } from "../../lib/formatDistanceKm";

type RecommendationListProps = {
    selectedRecommendationId: number | null;
    onSelect: (recommendationId: RecommendationListItem["id"]) => void;
    isLoading?: boolean;
    data: RecommendationListItem[];
}

export default function RecommendationList({
    selectedRecommendationId,
    onSelect,
    isLoading,
    data
}: RecommendationListProps) {
    if (isLoading) return <RecommendationListSkeleton />

    return (
        <Card className="flex h-full min-w-0 flex-col p-0">
            <CardHeader className="p-6 pb-0">
                <CardTitle className="text-xl">Recommended</CardTitle>
            </CardHeader>

            <CardContent className="flex-1 min-h-0">
                <ScrollArea className="h-full pb-6">
                    <div className="space-y-3 p-6 pb-0 pt-1">
                        {data.map((rec) => (
                            <ListItem
                                key={rec.id}
                                user={rec}
                                isSelected={selectedRecommendationId === rec.id}
                                onSelect={() => onSelect(rec.id)}
                            />
                        ))}
                    </div>
                </ScrollArea>
            </CardContent>
        </Card>
    );
}

type ListItemProps = {
    user: RecommendationListItem;
    isSelected: boolean;
    onSelect: () => void;
}

function ListItem({ user, isSelected, onSelect }: ListItemProps) {
    const distanceLabel = formatDistanceKm(user.distanceKm);

    return (
        <Item
            size='lg'
            variant='outline'
            asChild
        >
            <Button
                type="button"
                variant='outline'
                onClick={onSelect}
                aria-pressed={isSelected}
                className={cn(
                    "relative isolate flex w-full items-center overflow-hidden transition-all duration-400",
                    "active:scale-[0.99]",

                    "before:absolute before:inset-0 before:-z-10",
                    "before:bg-[linear-gradient(130deg,transparent_8%,color-mix(in_oklab,var(--primary)_18%,transparent)_35%,transparent_100%)]",
                    "dark:before:bg-[linear-gradient(130deg,transparent_8%,color-mix(in_oklab,var(--primary)_35%,transparent)_35%,transparent_100%)]",
                    "before:bg-[length:220%_220%]",
                    "before:bg-[position: 60%_0%]",
                    "before:opacity-0 before:transition-all before:duration-400",
                    "hover:before:bg-[position:100%_50%] hover:before:opacity-100 hover:border-primary/50",

                    isSelected && [
                        "border-primary",
                        "ring-1 ring-primary/50",
                        "shadow-(--surface-active-card-shadow)",
                        "scale-[1.01]",
                        "before:opacity-100",
                    ]
                )}
            >
                <ItemMedia className="shrink-0">
                    <ProfileAvatar
                        src={user.avatar}
                        firstName={user.firstName}
                        gender={user.gender}
                        size="lg"
                    />
                </ItemMedia>

                <ItemContent className="min-w-0 flex-1 gap-0">
                    <ItemTitle className="text-base">
                        {user.firstName}, {user.age}
                    </ItemTitle>
                    <ItemDescription className="flex items-center">
                        {user.location.name}
                        <DotIcon />
                        {distanceLabel}
                    </ItemDescription>
                </ItemContent>

                <ItemActions className="ml-auto flex shrink-0 flex-col items-end gap-1">
                    <span>{user.matchPercentage}%</span>
                    <span className="text-secondary-foreground">match</span>
                </ItemActions>
            </Button>
        </Item>
    );
}