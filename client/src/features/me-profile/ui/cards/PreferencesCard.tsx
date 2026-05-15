import type { MeProfile } from "../../model/types";
import { formatValue } from "../../lib/format";

import SectionCard from "../components/SectionCard";
import InfoList from "../components/InfoList";

type PreferencesCardProps = {
    profile: MeProfile;
};

export default function PreferencesCard({ profile }: PreferencesCardProps) {
    const [minAge, maxAge] = profile.ageRange;

    const items = [
        ["Looking for", formatValue(profile.lookingFor)],
        ["Relationship type", formatValue(profile.relationshipType)],
        ["Age range", `${minAge} – ${maxAge}`],
        ["Maximum radius", `Up to ${profile.maxRadiusKm} km`],
    ];

    return (
        <SectionCard title="Preferences">
            <InfoList items={items} />
        </SectionCard>
    );
}