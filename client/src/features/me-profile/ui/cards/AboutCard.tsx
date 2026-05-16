import type { Profile } from "@/entities/profile/model/types";
import { formatDate, formatValue } from "../../lib/format";

import SectionCard from "../components/SectionCard";
import InfoList from "../components/InfoList";
import ConversationHookBlock from "../components/ConversationHookBlock";

type AboutCardProps = {
    profile: Profile;
    onEdit?: () => void;
    onEditConversationHook?: () => void;
};

export default function AboutCard({
    profile,
    onEdit,
    onEditConversationHook,
}: AboutCardProps) {
    const items = [
        ["First name", profile.firstName],
        ["Gender", formatValue(profile.gender)],
        ["Birth date", formatDate(profile.birthDate)],
        ["Location", profile.location.name],
    ];

    return (
        <SectionCard title="About me" onEdit={onEdit}>
            <div className="space-y-5!">
                <p className="text-sm leading-6 text-muted-foreground">
                    {profile.aboutMe}
                </p>

                <InfoList items={items} />
                <ConversationHookBlock
                    value={profile.conversationHook}
                    onAdd={onEditConversationHook}
                    onEdit={onEditConversationHook}
                />
            </div>
        </SectionCard>
    );
}
