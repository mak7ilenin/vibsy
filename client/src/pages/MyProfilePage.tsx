import MeProfileView from "@/features/me-profile/ui/MeProfileView";
import { profile } from "@/features/me-profile/api/mock";
import { isMockMode } from "@/shared/config/env";
import { Card } from "@/shared/ui/card";

export default function MyProfilePage() {
    if (!isMockMode) {
        return (
            <div className="mx-auto flex w-full max-w-3xl flex-col gap-4 px-4 py-8 sm:px-0">
                <Card className="border-dashed text-center">
                    <h1 className="text-lg font-semibold">Profile data unavailable</h1>
                    <div className="text-sm text-muted-foreground">
                        The current backend does not yet return the full owner profile
                        shape needed by this page. Run mock mode to preview the profile UI.
                    </div>
                </Card>
            </div>
        );
    }

    return <MeProfileView profile={profile} />;
}
