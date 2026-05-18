import { useAuth } from "@/app/providers/auth";
import ConnectionsView from "@/features/connections/ui/ConnectionsView";

export default function ConnectionsPage() {
    const { user: authUser } = useAuth();

    if (!authUser) return null;

    return <ConnectionsView authUserId={authUser.id} />;
}
