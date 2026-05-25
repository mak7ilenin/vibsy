import { useMyProfile } from "@/features/me-profile/api/queries";

import PageLoader from "@/shared/ui/loaders/PageLoader";
import MeProfileView from "@/features/me-profile/ui/MeProfileView";
import MeProfileFallback from "@/features/me-profile/ui/MeProfileFallback";

export default function MyProfilePage() {
    const profileQuery = useMyProfile();

    if (profileQuery.isPending) {
        return <PageLoader className="flex-1 min-h-90" />;
    }

    if (profileQuery.isError) {
        return <MeProfileFallback profileQuery={profileQuery} />
    }

    return <MeProfileView profile={profileQuery.data} />;
}