import { Badge } from "@/shared/ui/badge";

import type { Profile } from "@/entities/profile/model/types";

import SectionCard from "../components/SectionCard";

type InterestsCardProps = {
    profile: Profile;
    onEdit?: () => void;
};

export default function InterestsCard({ profile, onEdit }: InterestsCardProps) {
    const interests = profile.interests ?? [];

    return (
        <SectionCard title="Interests" onEdit={onEdit}>
            {interests.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                    {interests.map((interest) => (
                        <Badge
                            key={interest}
                            variant="secondary"
                            className="rounded-full px-3 py-1.5"
                        >
                            {interest}
                        </Badge>
                    ))}
                </div>
            ) : (
                <p className="text-sm text-muted-foreground">
                    No interests added yet.
                </p>
            )}
        </SectionCard>
    );
}
