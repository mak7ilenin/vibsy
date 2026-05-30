import { Client, type IMessage } from '@stomp/stompjs';
import SockJS from 'sockjs-client';

import { SOCKET_RECONNECT_DELAY, WS_URL, SOCKET_DEBUG_ENABLED } from '../config/socket-config';
import type { StompSocketSubscribeOptions, StompSocketPublishOptions } from './types';

export type StompSocket = {
    connect: () => void;
    disconnect: () => Promise<void>;
    isConnected: () => boolean;
    subscribeToConnection: (handler: () => void) => () => void;

    subscribe: <T>(props: StompSocketSubscribeOptions<T>) => (() => void) | undefined;
    publish: <T>(props: StompSocketPublishOptions<T>) => void;
};

export function createStompSocket(): StompSocket {
    const connectionListeners = new Set<() => void>();

    function notifyConnectionListeners() {
        connectionListeners.forEach((listener) => listener());
    }

    const client = new Client({
        webSocketFactory: () => new SockJS(WS_URL),
        reconnectDelay: SOCKET_RECONNECT_DELAY,
        onConnect: notifyConnectionListeners,
        onDisconnect: notifyConnectionListeners,
        onWebSocketClose: notifyConnectionListeners,
        onStompError: notifyConnectionListeners,
    });

    if (SOCKET_DEBUG_ENABLED) {
        client.debug = (message) => {
            console.log('[STOMP]', message);
        };
    }

    function connect() {
        if (client.active) return;
        client.activate();
    }

    async function disconnect() {
        if (!client.active) return;
        await client.deactivate();
    }

    function isConnected() {
        return client.connected;
    }

    function subscribeToConnection(handler: () => void) {
        connectionListeners.add(handler);

        return () => {
            connectionListeners.delete(handler);
        };
    }

    function subscribe<T>({
        destination,
        handler,
    }: StompSocketSubscribeOptions<T>): (() => void) | undefined {
        if (!client.connected) {
            console.warn('Tried to subscribe before socket connection was established.');
            return;
        }

        const subscribtion = client.subscribe(destination, (message: IMessage) => {
            handler(JSON.parse(message.body) as T);
        });

        return () => subscribtion.unsubscribe();
    }

    function publish<T>({ destination, body }: StompSocketPublishOptions<T>) {
        if (!client.connected) {
            console.warn('Tried to publish before socket connection was established.');
            return;
        }

        client.publish({
            destination,
            body: JSON.stringify(body)
        });
    }

    return {
        connect,
        disconnect,
        isConnected,
        subscribeToConnection,
        subscribe,
        publish,
    };
}
