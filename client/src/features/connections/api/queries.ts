import { useQuery } from "@tanstack/react-query";

import { isMockMode } from "@/shared/config/env";

import { getConnectionsDataFromApi } from "./getConnectionsData";
import { getMockConnectionsData } from "./mock";
import { connectionQueryKeys } from "./queryKeys";
import type { ConnectionsData } from "../model/types";

export function useConnections(authUserId: number) {
    return useQuery<ConnectionsData>({
        queryKey: connectionQueryKeys.summary(authUserId),
        queryFn: () => {
            if (isMockMode) {
                return Promise.resolve(getMockConnectionsData(authUserId));
            }

            return getConnectionsDataFromApi(authUserId);
        },
    });
}