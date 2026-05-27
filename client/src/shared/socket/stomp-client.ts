import { Client, type IMessage, type StompSubscription } from '@stomp/stompjs';
import SockJS from 'sockjs-client';

import { SOCKET_RECONNECT_DELAY, WS_URL, SOCKET_DEBUG_ENABLED } from '../config/socket-config';
import type { StompSocketSubscribeOptions, StompSocketPublishOptions } from './types';

export type StompSocket = {
    connect: () => void;
    disconnect: () => Promise<void>;
    isConnected: () => boolean;

    subscribe: <T>(props: StompSocketSubscribeOptions<T>) => StompSubscription | null;
    publish: <T>(props: StompSocketPublishOptions<T>) => void;
};

export function createStompSocket(): StompSocket {
    const client = new Client({
        webSocketFactory: () => new SockJS(WS_URL),
        reconnectDelay: SOCKET_RECONNECT_DELAY,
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

    function subscribe<T>({
        destination,
        handler,
    }: StompSocketSubscribeOptions<T>): StompSubscription | null {
        if (!client.connected) {
            console.warn('Tried to subscribe before socket connection was established.');
            return null;
        }

        return client.subscribe(destination, (message: IMessage) => {
            try {
                handler(JSON.parse(message.body) as T);
            } catch {
                console.error('Failed to parse websocket message:', message.body);
            }
        });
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
        subscribe,
        publish,
    };
}