import { createContext } from "react";
import type { StompSocket } from "@/shared/socket/stomp-client";

export const SocketContext = createContext<StompSocket | null>(null);