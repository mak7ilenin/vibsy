import type {
    Connection,
    CurrentConnectionAction,
} from "@/features/connections/model/types";
import { Card } from "@/shared/ui/card";

import CurrentConnectionCard from "./CurrentConnectionCard";

type CurrentConnectionsSectionProps = {
    connections: Connection[];
    onAction: (action: CurrentConnectionAction, connection: Connection) => void;
    onViewProfile: (userId: Connection["user"]["id"]) => void;
};

export default function CurrentConnectionsSection({
    connections,
    onAction,
    onViewProfile,
}: CurrentConnectionsSectionProps) {
    return (
        <section className="space-y-4">
            <div>
                <h1 className="font-heading text-2xl font-semibold tracking-normal">
                    Connections
                </h1>
                <p className="mt-1 text-sm text-muted-foreground">
                    {connections.length} current
                </p>
            </div>

            {connections.length > 0 ? (
                <div className="grid gap-3">
                    {connections.map((connection) => (
                        <CurrentConnectionCard
                            key={connection.id}
                            connection={connection}
                            onAction={onAction}
                            onViewProfile={onViewProfile}
                        />
                    ))}
                </div>
            ) : (
                <Card className="items-center justify-center border-dashed py-10 text-center">
                    <p className="text-sm font-medium text-muted-foreground">
                        No current connections
                    </p>
                </Card>
            )}
        </section>
    );
}
