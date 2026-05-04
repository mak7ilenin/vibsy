import { useState } from "react";
import { DotIcon } from "lucide-react";

import {
    Card,
    CardHeader,
    CardContent,
    CardTitle
} from "@/shared/ui/card";
import {
    Item,
    ItemActions,
    ItemContent,
    ItemDescription,
    ItemMedia,
    ItemTitle,
} from "@/shared/ui/item";
import {
    Avatar,
    AvatarFallback,
    AvatarImage,
} from "@/shared/ui/avatar";
import { cn } from "@/shared/lib/utils";

import AvatarPlaceholder from "@/shared/ui/avatar-placeholder";

type UserItem = {
    id: number;
    avatar: string;
    name: string;
    age: number;
    gender: 'male' | 'female' | 'other';
    city: string;
    distance: number;
    matchPercentage: number;
}

type ListItemProps = {
    user: UserItem;
    isSelected: boolean;
    onSelect: () => void;
}

const data: UserItem[] = [
    {
        id: 1,
        avatar: "https://imaginus.ca/cdn/shop/products/S-KC66F.jpg?v=1655155068",
        name: 'Rihanna',
        age: 38,
        gender: 'female',
        city: 'Tartu',
        distance: 34,
        matchPercentage: 86
    },
    {
        id: 2,
        avatar: "https://imaginus.ca/cdn/shop/products/S-KC66F.jpg?v=1655155068",
        name: 'Rihanna',
        age: 38,
        gender: 'female',
        city: 'Tartu',
        distance: 34,
        matchPercentage: 86
    },
    {
        id: 3,
        avatar: "https://imaginus.ca/cdn/shop/products/S-KC66F.jpg?v=1655155068",
        name: 'Rihanna',
        age: 38,
        gender: 'female',
        city: 'Tartu',
        distance: 34,
        matchPercentage: 86
    },
    {
        id: 4,
        avatar: "https://imaginus.ca/cdn/shop/products/S-KC66F.jpg?v=1655155068",
        name: 'Rihanna',
        age: 38,
        gender: 'female',
        city: 'Tartu',
        distance: 34,
        matchPercentage: 86
    },
]

export default function RecommendationList() {
    const [selectedUserId, setSelectedUserId] = useState(0);

    return (
        <Card className="w-100">
            <CardHeader>
                <CardTitle className="text-xl text-secondary-foreground">
                    Recommended
                </CardTitle>
            </CardHeader>

            <CardContent className="space-y-3">
                {data.map((user) => (
                    <ListItem
                        key={user.id}
                        user={user}
                        isSelected={selectedUserId === user.id}
                        onSelect={() => setSelectedUserId(user.id)}
                    />
                ))}
            </CardContent>
        </Card>
    );
}

function ListItem({ user, isSelected, onSelect }: ListItemProps) {
    return (
        <Item
            size='lg'
            variant='outline'
            onClick={onSelect}
            className={cn(
                "cursor-pointer",
                "transition-all duration-200",
                isSelected &&
                [
                    "border-primary",
                    "bg-[linear-gradient(130deg,transparent_8%,var(--primary-dark)_35%,transparent_100%)]",
                    "shadow-(--surface-active-card-shadow)",
                ]
            )}
        >
            <ItemMedia>
                <Avatar size="lg">
                    <AvatarImage src={user.avatar} />
                    <AvatarFallback>
                        <AvatarPlaceholder gender={user.gender} />
                    </AvatarFallback>
                </Avatar>
            </ItemMedia>

            <ItemContent className="gap-0">
                <ItemTitle className="text-base">
                    {user.name}, {user.age}
                </ItemTitle>
                <ItemDescription className="flex items-center">
                    {user.city}
                    <DotIcon />
                    {user.distance} km away
                </ItemDescription>
            </ItemContent>

            <ItemActions className="flex flex-col gap-1">
                <span>{user.matchPercentage}%</span>
                <span className="text-secondary-foreground">match</span>
            </ItemActions>
        </Item>
    );
}