import { Badge } from "@/shared/ui/badge";
import { cn } from "@/shared/lib/utils";

import type { Profile } from "@/entities/profile/model/types";
import { formatValue } from "../../lib/format";
import { getCortisolBadgeClass } from "../../lib/cortisol";

import SectionCard from "../components/SectionCard";
import InfoList from "../components/InfoList";
import CortisolMeter from "../components/CortisolMeter";

type LifestyleCardProps = {
    profile: Profile;
    onEdit?: () => void;
};

export default function LifestyleCard({ profile, onEdit }: LifestyleCardProps) {
    const items = [
        ["Smoking", formatValue(profile.smoking)],
        ["Drinking", formatValue(profile.drinking)],
        ["Activity level", formatValue(profile.activityLevel)],
        ["Sleep schedule", formatValue(profile.sleepSchedule)],
    ];

    return (
        <SectionCard title="Lifestyle" onEdit={onEdit}>
            <div className="space-y-5">
                <div className="rounded-2xl border border-primary/20 bg-primary/5 p-4">
                    <div className="flex items-center justify-between gap-3">
                        <div>
                            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                                Current vibe
                            </p>
                            <p className="mt-1 text-sm text-muted-foreground">
                                Personality signal on your profile
                            </p>
                        </div>

                        <Badge
                            className="
                            rounded-full px-4 py-3 
                            bg-transparent border-primary/75 border-2 
                            text-accent-foreground text-sm
                        "
                        >
                            {formatValue(profile.vibe)}
                        </Badge>
                    </div>
                </div>

                <InfoList items={items} />

                <div className="border-t border-foreground/20 pt-5">
                    <div className="mb-3 flex items-start justify-between gap-3">
                        <div>
                            <p className="text-sm font-medium">Cortisol level</p>
                            <p className="text-xs text-muted-foreground">
                                Stress-energy indicator
                            </p>
                        </div>

                        <Badge
                            variant="outline"
                            className={cn(
                                "rounded-full px-3 py-1",
                                getCortisolBadgeClass(profile.cortisol)
                            )}
                        >
                            {formatValue(profile.cortisol)}
                        </Badge>
                    </div>

                    <CortisolMeter value={profile.cortisol} />
                </div>
            </div>
        </SectionCard>
    );
}
