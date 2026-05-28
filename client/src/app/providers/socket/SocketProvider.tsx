import { useEffect, useMemo } from "react";

import { useAuth } from "@/app/providers/auth/useAuth";
import { createStompSocket } from "@/shared/socket/stomp-client";

import { SocketContext } from "./socket-context";

type SocketProviderProps = {
    children: React.ReactNode;
};

export function SocketProvider({ children }: SocketProviderProps) {
    const { isAuthenticated } = useAuth();

    const socket = useMemo(() => createStompSocket(), []);

    useEffect(() => {
        if (!isAuthenticated) return;

        socket.connect();

        return () => {
            void socket.disconnect();
        };
    }, [isAuthenticated, socket]);

    return (
        <SocketContext.Provider value={socket}>
            {children}
        </SocketContext.Provider>
    );
}