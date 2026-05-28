import type { UseQueryResult } from "@tanstack/react-query";
import type { Profile } from "@/entities/profile/model/types";
import { Button } from "@/shared/ui/button";
import { Card } from "@/shared/ui/card";

type MeProfileFallbackProps = {
    profileQuery: UseQueryResult<Profile, Error>;
}

export default function MeProfileFallback({ profileQuery }: MeProfileFallbackProps) {
    return (
        <div className="mx-auto flex w-full max-w-2xl flex-col gap-4 px-4 py-8 sm:px-0">
            <Card className="items-center gap-4 border-dashed py-10 text-center">
                <div className="space-y-1">
                    <h1 className="text-lg font-semibold">
                        Could not load profile
                    </h1>

                    <p className="text-sm text-muted-foreground">
                        Something went wrong while loading your profile data.
                    </p>
                </div>

                <Button
                    type="button"
                    variant="outline"
                    onClick={() => profileQuery.refetch()}
                    disabled={profileQuery.isFetching}
                >
                    {profileQuery.isFetching ? "Refreshing..." : "Refresh"}
                </Button>
            </Card>
        </div>
    );
}
