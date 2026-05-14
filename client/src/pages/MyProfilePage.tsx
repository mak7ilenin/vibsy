import { CameraIcon, EyeIcon, PencilIcon, MapPinIcon } from "lucide-react";

import { Button } from "@/shared/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/card";
import { Badge } from "@/shared/ui/badge";
import { cn } from "@/shared/lib/utils";

const profile = {
    firstName: "Maksim",
    age: 24,
    location: "Kohtla-Järve, Estonia",
    avatar: "https://images.unsplash.com/photo-1519345182560-3f2917c472ef",
    about:
        "Curious by nature and always up for a good adventure. I enjoy meaningful conversations, travel, and discovering new coffee spots.",
    completion: 78,
    interests: ["Hiking", "Photography", "Coffee", "Tech", "Reading", "Movies"],
    aboutDetails: [
        ["Work", "Software Engineer"],
        ["Education", "TalTech — Computer Science"],
        ["Height", "183 cm"],
        ["Languages", "Estonian, English, Russian"],
        ["Religion", "Spiritual"],
        ["Smoking", "Non-smoker"],
    ],
    lifestyle: [
        ["Exercise", "3–4 times a week"],
        ["Diet", "Mostly healthy"],
        ["Drinks", "Socially"],
        ["Pets", "Dog lover 🐶"],
    ],
    lookingFor: [
        ["I'm looking for", "A relationship"],
        ["Age range", "21 – 30"],
        ["Distance", "Up to 100 km"],
        ["Intentions", "Long-term"],
    ],
};

export default function MyProfilePage() {
    return (
        <div className="mx-auto flex w-full max-w-5xl flex-col gap-5 px-4 py-5 sm:px-0">
            <PageHeader />

            <ProfileHero />

            <div className="grid gap-4 lg:grid-cols-[1fr_0.9fr]">
                <div className="flex flex-col gap-4">
                    <AboutCard />
                    <LookingForCard />
                </div>

                <div className="flex flex-col gap-4">
                    <InterestsCard />
                    <LifestyleCard />
                    <QuickTipCard />
                </div>
            </div>
        </div>
    );
}

function PageHeader() {
    return (
        <div className="flex items-start justify-between gap-4">
            <div>
                <h1 className="text-2xl font-semibold tracking-tight">My Profile</h1>
                <p className="text-sm text-muted-foreground">
                    Manage and grow your profile
                </p>
            </div>
        </div>
    );
}

function ProfileHero() {
    return (
        <Card className="overflow-hidden rounded-3xl">
            <CardContent className="p-5 sm:p-6">
                <div className="grid gap-6 lg:grid-cols-[220px_1fr_250px] lg:items-center">
                    <div className="flex justify-center lg:justify-start">
                        <div className="relative">
                            <img
                                src={profile.avatar}
                                alt={`${profile.firstName} profile`}
                                className="size-44 rounded-full object-cover sm:size-52"
                            />

                            <Button
                                size="icon"
                                variant="secondary"
                                className="absolute bottom-3 right-3 size-10 rounded-full shadow-md"
                            >
                                <CameraIcon className="size-4" />
                            </Button>
                        </div>
                    </div>

                    <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
                        <div className="flex items-center gap-2">
                            <h2 className="text-3xl font-semibold tracking-tight">
                                {profile.firstName}, {profile.age}
                            </h2>

                            <Badge className="rounded-full px-2">✓</Badge>
                        </div>

                        <div className="mt-2 flex items-center gap-1.5 text-sm text-muted-foreground">
                            <MapPinIcon className="size-4" />
                            <span>{profile.location}</span>
                        </div>

                        <div className="mt-4 flex max-w-md items-start gap-3">
                            <p className="text-sm leading-6 text-muted-foreground">
                                Curious by nature and always up for a good adventure.
                            </p>

                            <Button
                                size="icon"
                                variant="ghost"
                                className="hidden size-8 shrink-0 sm:inline-flex"
                            >
                                <PencilIcon className="size-4" />
                            </Button>
                        </div>

                        <div className="mt-6 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
                            <Button className="gap-2">
                                <PencilIcon className="size-4" />
                                Edit profile
                            </Button>

                            <Button variant="outline" className="gap-2">
                                <EyeIcon className="size-4" />
                                Preview public profile
                            </Button>
                        </div>
                    </div>

                    <ProfileCompletionCard compact />
                </div>
            </CardContent>
        </Card>
    );
}

function ProfileCompletionCard({ compact = false }: { compact?: boolean }) {
    return (
        <Card className={cn("rounded-2xl", compact && "hidden lg:block")}>
            <CardContent>
                <h3 className="font-medium">Profile completion</h3>

                <div className="mt-4 flex items-center gap-4">
                    <CircleProgress value={profile.completion} />

                    <div className="min-w-0 space-y-2!">
                        <p className="text-sm font-medium">Great job!</p>
                        <p className="text-xs text-muted-foreground">
                            Add a few more details to boost your matches.
                        </p>
                    </div>
                </div>

                <div className="mt-4 space-y-2 text-sm">
                    <CompletionItem done>Add about me</CompletionItem>
                    <CompletionItem done>Add interests</CompletionItem>
                    <CompletionItem done>Add lifestyle</CompletionItem>
                    <CompletionItem>Add another photo +15%</CompletionItem>
                </div>
            </CardContent>
        </Card>
    );
}

function CircleProgress({
    value,
    size = 56,
    strokeWidth = 6,
}: {
    value: number;
    size?: number;
    strokeWidth?: number
}) {
    const radius = (size - strokeWidth) / 2;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (value / 100) * circumference;

    return (
        <div
            className="relative inline-grid place-items-center"
            style={{ width: size, height: size }}
        >
            <svg
                width={size}
                height={size}
                viewBox={`0 0 ${size} ${size}`}
                className="-rotate-90"
            >
                <circle
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={strokeWidth}
                    className="text-muted"
                />

                <circle
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={strokeWidth}
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    strokeDashoffset={offset}
                    className="text-primary transition-all duration-500"
                />
            </svg>

            <span className="absolute text-xs font-semibold">
                {value}%
            </span>
        </div>
    );
}

function CompletionItem({
    done,
    children,
}: {
    done?: boolean;
    children: React.ReactNode;
}) {
    return (
        <div className="flex items-center gap-2 text-xs">
            <span
                className={cn(
                    "size-3 rounded-full border",
                    done ? "border-primary bg-primary/50" : "border-muted-foreground/40"
                )}
            />
            <span className={cn(!done && "text-muted-foreground")}>{children}</span>
        </div>
    );
}

function SectionCard({
    title,
    children,
}: {
    title: string;
    children: React.ReactNode;
}) {
    return (
        <Card className="rounded-3xl gap-2">
            <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-base">{title}</CardTitle>

                <Button size="icon" variant="ghost" className="size-8">
                    <PencilIcon className="size-4" />
                </Button>
            </CardHeader>

            <CardContent>{children}</CardContent>
        </Card>
    );
}

function AboutCard() {
    return (
        <SectionCard title="About me">
            <div className="space-y-5!">
                <p className="text-sm leading-6 text-muted-foreground">
                    {profile.about}
                </p>

                <InfoList items={profile.aboutDetails} />
            </div>
        </SectionCard>
    );
}

function InterestsCard() {
    return (
        <SectionCard title="Interests">
            <div className="flex flex-wrap gap-2">
                {profile.interests.map((interest) => (
                    <Badge
                        key={interest}
                        variant="secondary"
                        className="rounded-full px-4 py-2"
                    >
                        {interest}
                    </Badge>
                ))}
            </div>
        </SectionCard>
    );
}

function LifestyleCard() {
    return (
        <SectionCard title="Lifestyle">
            <InfoList items={profile.lifestyle} />
        </SectionCard>
    );
}

function LookingForCard() {
    return (
        <SectionCard title="Looking for">
            <InfoList items={profile.lookingFor} />
        </SectionCard>
    );
}

function InfoList({ items }: { items: string[][] }) {
    return (
        <div className="space-y-3">
            {items.map(([label, value]) => (
                <div
                    key={label}
                    className="grid grid-cols-[130px_1fr] gap-4 text-sm sm:grid-cols-[150px_1fr]"
                >
                    <span className="text-muted-foreground">{label}</span>
                    <span className="font-medium">{value}</span>
                </div>
            ))}
        </div>
    );
}

function QuickTipCard() {
    return (
        <Card className="overflow-hidden flex-1 rounded-3xl border-primary/20 bg-primary/5">
            <CardContent className="space-y-3!">
                <p className="text-sm font-medium text-primary">Quick tip</p>

                <h3 className="mt-3 font-semibold">
                    You currently have one photo.
                </h3>

                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    Adding more photos can increase your matches by up to 45%.
                </p>

                <Button size='sm' className="w-full">Add more photos</Button>
            </CardContent>
        </Card>
    );
}