import { mockConnections } from "@/features/connections/api/mock";

import { mapConnectionResponsesToRequests } from "./mapConnectionRequests";

export function getMockIncomingConnectionRequests() {
    // TODO: Replace mock profile lookup with profile endpoint when backend returns user preview data.
    // TODO: Use only real incoming request data once backend/profile fixtures are ready end-to-end.
    return mapConnectionResponsesToRequests(mockConnections, "incoming");
}
