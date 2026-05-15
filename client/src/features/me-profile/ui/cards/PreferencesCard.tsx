import type { Profile } from "@/entities/profile/model/types";
import { formatValue } from "../../lib/format";

import SectionCard from "../components/SectionCard";
import InfoList from "../components/InfoList";

type PreferencesCardProps = {
    profile: Profile;
    onEdit?: () => void;
};

export default function PreferencesCard({
    profile,
    onEdit,
}: PreferencesCardProps) {
    const [minAge, maxAge] = profile.ageRange;

    const items = [
        ["Looking for", formatValue(profile.lookingFor)],
        ["Relationship type", formatValue(profile.relationshipType)],
        ["Age range", `${minAge} - ${maxAge}`],
        ["Maximum radius", `Up to ${profile.maxRadiusKm} km`],
    ];

    return (
        <SectionCard title="Preferences" onEdit={onEdit}>
            <InfoList items={items} />
        </SectionCard>
    );
}
