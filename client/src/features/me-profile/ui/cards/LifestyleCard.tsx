import { Badge } from "@/shared/ui/badge";
import { cn } from "@/shared/lib/utils";

import type { MeProfile } from "../../model/types";
import { formatValue } from "../../lib/format";
import { getCortisolBadgeClass } from "../../lib/cortisol";

import SectionCard from "../components/SectionCard";
import InfoList from "../components/InfoList";
import CortisolMeter from "../components/CortisolMeter";

type LifestyleCardProps = {
    profile: MeProfile;
};

export default function LifestyleCard({ profile }: LifestyleCardProps) {
    const items = [
        ["Smoking", formatValue(profile.smoking)],
        ["Drinking", formatValue(profile.drinking)],
        ["Activity level", formatValue(profile.activityLevel)],
        ["Sleep schedule", formatValue(profile.sleepSchedule)],
    ];

    return (
        <SectionCard title="Lifestyle">
            <div className="space-y-5">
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