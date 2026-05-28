type SubscribeHandler<T> = (payload: T) => void;

export type StompSocketSubscribeOptions<T> = {
    destination: string;
    handler: SubscribeHandler<T>;
};

export type StompSocketPublishOptions<T> = {
    destination: string;
    body: T;
};