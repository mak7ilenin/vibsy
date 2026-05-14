import { Badge } from "@/shared/ui/badge";

import type { MeProfile } from "../../model/types";

import SectionCard from "../components/SectionCard";

type InterestsCardProps = {
    profile: MeProfile;
};

export default function InterestsCard({ profile }: InterestsCardProps) {
    const interests = profile.interests ?? [];

    return (
        <SectionCard title="Interests">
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