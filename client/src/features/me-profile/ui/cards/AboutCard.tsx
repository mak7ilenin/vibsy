import type { MeProfile } from "../../model/types";
import { formatDate, formatValue } from "../../lib/format";

import SectionCard from "../components/SectionCard";
import InfoList from "../components/InfoList";
import ConversationHookBlock from "../components/ConversationHookBlock";

type AboutCardProps = {
    profile: MeProfile;
};

export default function AboutCard({ profile }: AboutCardProps) {
    const items = [
        ["First name", profile.firstName],
        ["Gender", formatValue(profile.gender)],
        ["Birth date", formatDate(profile.birthDate)],
        ["Location", profile.location],
    ];

    return (
        <SectionCard title="About me">
            <div className="space-y-5!">
                <p className="text-sm leading-6 text-muted-foreground">
                    {profile.aboutMe}
                </p>

                <InfoList items={items} />
                <ConversationHookBlock value={profile.conversationHook} />
            </div>
        </SectionCard>
    );
}